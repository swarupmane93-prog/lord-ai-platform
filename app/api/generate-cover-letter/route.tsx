import { NextResponse } from 'next/server';
import { renderToStream } from '@react-pdf/renderer';
import { CoverLetterTemplate } from '@/components/CoverLetterTemplate';

export const runtime = 'nodejs';

// Fallback template for when the AI race completely fails
const getFallbackTemplate = (applicantName: string, jobTitle: string, companyName: string) => `
${applicantName}
London, United Kingdom
email@example.com
+44 7911 123456
${new Date().toLocaleDateString()}

Hiring Manager
${companyName}
${companyName} Corporate Office

Dear Hiring Manager,

I am writing to express my strong interest in the ${jobTitle} position at ${companyName}. 

I am a highly motivated professional with a strong technical background. I am confident that my skills align well with the requirements of this role, and I am eager to contribute to ${companyName}'s continued success. 

Thank you for your time and consideration.

Sincerely,

${applicantName}
`;

async function fetchOpenRouter(modelName: string, systemPrompt: string, userPrompt: string) {
  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
      'HTTP-Referer': 'https://lordai.com', 
      'X-Title': 'Resume Assistant',
    },
    body: JSON.stringify({
      model: modelName,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      temperature: 0.1,
    })
  });

  if (!res.ok) throw new Error(`Model ${modelName} failed.`);

  const data = await res.json();
  if (!data.choices || data.choices.length === 0) throw new Error(`Model ${modelName} empty.`);
  return data.choices[0].message.content;
}

// Simple Regex extractor to rescue the PDF if the AI fails
function extractJobDetails(jd: string) {
  const companyMatch = jd.match(/(?:at|for|company:)\s*([A-Z][a-z]+(?:\s[A-Z][a-z]+)*)/i);
  const titleMatch = jd.match(/([A-Z][a-z]+(?:\s[A-Z][a-z]+)*\s(?:Architect|Engineer|Developer|Analyst|Manager))/i);
  
  return {
    company: companyMatch ? companyMatch[1] : "Target Company",
    title: titleMatch ? titleMatch[1] : "the position"
  };
}

export async function POST(req: Request) {
  try {
    const { resumeText, jobDescriptionText, applicantName } = await req.json();

    if (!resumeText || !jobDescriptionText) {
      return NextResponse.json({ error: "Missing required document data." }, { status: 400 });
    }

    const finalName = applicantName || "Swarup Sudhir Mane";
    const details = extractJobDetails(jobDescriptionText);

    const systemPrompt = `
      You are an Elite Resume Architect for LORD AI.
      TASK: Generate a professional Cover Letter based on the provided Resume and Job Description.
      
      RULES:
      1. Use the provided resume details to personalize the letter.
      2. If you find a bracket like [Job Title], replace it with the actual title from the job description.
      3. If you find a bracket like [Company Name], replace it with the company name from the job description.
      4. DO NOT leave any brackets [ ] in your output.
      5. The output must be the FULL text of the letter, not a template.
      6. End with: "Sincerely,\n\n${finalName}"
    `;

    const userPrompt = `
      APPLICANT: ${finalName}
      JOB DESCRIPTION: ${jobDescriptionText}
      RESUME: ${resumeText}
    `;

    let finalLetter = "";
    try {
      finalLetter = await Promise.any([
        fetchOpenRouter('meta-llama/llama-3.3-70b-instruct:free', systemPrompt, userPrompt),
        fetchOpenRouter('mistralai/mistral-large-2407', systemPrompt, userPrompt),
        fetchOpenRouter('qwen/qwen-2.5-72b-instruct:free', systemPrompt, userPrompt)
      ]);

      // If the AI is lazy and leaves brackets, force clean
      if (finalLetter.includes('[')) {
        finalLetter = finalLetter.replace(/\[Job Title\]/g, details.title)
                                 .replace(/\[Company Name\]/g, details.company);
      }

    } catch (raceError) {
      console.error("AI Race Failed, engaging extraction fallback.", raceError);
      finalLetter = getFallbackTemplate(finalName, details.title, details.company);
    }

    const pdfStream = await renderToStream(
        <CoverLetterTemplate data={{ coverLetterText: finalLetter }} />
    );
    
    const chunks: Buffer[] = [];
    for await (const chunk of pdfStream) {
      chunks.push(chunk as Buffer); 
    }
    const pdfBuffer = Buffer.concat(chunks);

    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="LORD_AI_Cover_Letter.pdf"',
      },
    });

  } catch (error: any) {
    console.error("Cover Letter Generator Fatal Error:", error);
    return NextResponse.json({ error: "Failed to generate document" }, { status: 500 });
  }
}