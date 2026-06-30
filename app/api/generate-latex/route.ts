import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY || "",
});

export const maxDuration = 45;
export const dynamic = 'force-dynamic';

// The Stage 3 Latency-Optimized Race Pool
const LATEX_MODEL_POOL = [
  "qwen/qwen-2.5-72b-instruct",
  "meta-llama/llama-3.3-70b-instruct",
  "openai/gpt-4o-mini"
];

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { targetMarket, resumeData, applicantInfo, coverLetterBody, missingKeywords } = body;

    if (!resumeData || !targetMarket) {
      return NextResponse.json({ error: "Missing required data for LaTeX compilation." }, { status: 400 });
    }

    // 🛡️ Security Engine: Escapes LaTeX breaking characters for the Cover Letter
    const escapeLatex = (text: string | undefined | null) => {
      if (!text) return "";
      return String(text)
        .replace(/\\/g, '\\textbackslash ')
        .replace(/&/g, '\\&')
        .replace(/%/g, '\\%')
        .replace(/\$/g, '\\$')
        .replace(/#/g, '\\#')
        .replace(/_/g, '\\_')
        .replace(/\{/g, '\\{')
        .replace(/\}/g, '\\}')
        .replace(/~/g, '\\textasciitilde ')
        .replace(/\^/g, '\\textasciicircum ');
    };

    const applicantName = applicantInfo?.name || "Applicant Name";
    const nameParts = applicantName.split(' ');
    const firstName = escapeLatex(nameParts[0]);
    const lastName = nameParts.length > 1 ? escapeLatex(nameParts.slice(1).join(' ')) : "";
    const email = escapeLatex(applicantInfo?.email || "email@example.com");
    const phone = escapeLatex(applicantInfo?.phone || "+1234567890");
    const location = escapeLatex(applicantInfo?.location || "City, State");

    // ==========================================
    // 1. DETERMINISTIC COVER LETTER GENERATOR
    // ==========================================
    const clBody = escapeLatex(coverLetterBody) || "Cover letter content missing.";
    let fullCoverLetterLatex = "";

    if (targetMarket === "European") {
      fullCoverLetterLatex = `\\documentclass[11pt,a4paper,sans]{moderncv} 
\\moderncvstyle{contemporary}                       
\\moderncvcolor{blue}                               
\\usepackage[hmargin=1in,vmargin=1in]{geometry}  
\\name{${firstName}}{${lastName}}
\\address{${location}}{}{}
\\phone[mobile]{${phone}}                   
\\email{${email}}                                                       
\\begin{document}
\\recipient{Hiring Manager}{Target Company}
\\date{\\today}
\\opening{Dear Hiring Manager,}
\\closing{Sincerely,}
\\makelettertitle

${clBody}

\\vspace{0.5cm}
\\makeletterclosing
\\end{document}`;
    } else if (targetMarket === "US/Canada") {
      fullCoverLetterLatex = `\\documentclass[10pt,letterpaper]{article}
\\usepackage[margin=1in]{geometry}
\\usepackage{hyperref}
\\setlength{\\parindent}{0pt}
\\setlength{\\parskip}{1em}
\\begin{document}
\\begin{center}
  {\\Huge \\textbf{${firstName} ${lastName}}} \\\\ \\vspace{0.1in}
  ${location} | ${phone} | \\href{mailto:${email}}{${email}}
\\end{center}
\\vspace{0.2in}
\\today \\vspace{0.1in}\\\\
Hiring Manager\\\\
Target Company \\vspace{0.1in}\\\\
\\textbf{Re: Job Application} \\vspace{0.1in}\\\\
Dear Hiring Manager,\\\\

${clBody}\\\\

Sincerely,\\\\
${firstName} ${lastName}
\\end{document}`;
    } else {
      fullCoverLetterLatex = `\\documentclass[10pt,a4paper]{article}
\\usepackage[margin=1in]{geometry}
\\usepackage{hyperref}
\\setlength{\\parindent}{0pt}
\\setlength{\\parskip}{0.8em}
\\begin{document}
\\textbf{\\LARGE ${firstName} ${lastName}} \\\\
\\rule{\\textwidth}{0.4pt} \\\\
${location} | ${phone} | ${email} \\vspace{0.2in}\\\\
\\today \\vspace{0.1in}\\\\
\\textbf{Hiring Manager}\\\\
Target Company \\vspace{0.2in}\\\\
Dear Hiring Manager,\\\\

${clBody}\\\\

Sincerely,\\\\
${firstName} ${lastName}
\\end{document}`;
    }

    // ==========================================
    // 2. ATS-VECTOR RESUME SYNTHESIS (LLM RACE)
    // ==========================================
    const keywordInstruction = missingKeywords && missingKeywords.length > 0
      ? `[MANDATORY ATS INJECTION] You MUST naturally weave these exact keywords into the candidate's 'Experience' bullet points: ${missingKeywords.join(', ')}. Do not list them in a separate block.`
      : "Ensure all bullet points are metric-driven.";

    // We feed your exact template structure to the LLM so it does not hallucinate the layout
    let templateSkeleton = "";
    if (targetMarket === "European") {
      templateSkeleton = `\\documentclass[11pt,a4paper,sans]{moderncv}\n\\moderncvstyle{classic}\n\\moderncvcolor{blue}\n\\usepackage[scale=0.75]{geometry}\n\\name{${firstName}}{${lastName}}\n\\email{${email}}\n\\phone[mobile]{${phone}}\n\\extrainfo{${location}}\n\\begin{document}\n\\makecvtitle\n\\section{Summary}\n% Insert summary here\n\\section{Experience}\n% Use \\cventry{dates}{title}{company}{location}{}{\\begin{itemize}\\item ... \\end{itemize}}\n\\section{Education}\n% Use \\cventry...\n\\section{Technical Skills}\n\\cvitem{Skills}{% Insert skills here}\n\\end{document}`;
    } else if (targetMarket === "US/Canada") {
      templateSkeleton = `\\documentclass[11pt,letterpaper]{article}\n\\usepackage[margin=0.75in]{geometry}\n\\usepackage{enumitem}\n\\usepackage{hyperref}\n\\setlength{\\parindent}{0pt}\n\\begin{document}\n\\begin{center}\n{\\Huge \\textbf{${firstName} ${lastName}}} \\\\\n\\vspace{0.2em}\n${phone} | ${email} | ${location}\n\\end{center}\n\\vspace{1em}\n\\noindent\\textbf{\\large PROFESSIONAL SUMMARY} \\\\\n\\rule{\\textwidth}{0.5pt} \\\\\n% Insert summary here\n\\vspace{1em}\n\\noindent\\textbf{\\large PROFESSIONAL EXPERIENCE} \\\\\n\\rule{\\textwidth}{0.5pt} \\\\\n\\vspace{0.5em}\n% Format: \\noindent\\textbf{Job Title} \\hfill Dates \\\\\n% \\textit{Company | Location}\n% \\begin{itemize} \\setlength\\itemsep{-0.2em} \\item ... \\end{itemize} \\vspace{0.5em}\n\\vspace{1em}\n\\noindent\\textbf{\\large TECHNICAL SKILLS} \\\\\n\\rule{\\textwidth}{0.5pt} \\\\\n% Insert skills here\n\\end{document}`;
    } else {
      templateSkeleton = `\\documentclass[10pt,a4paper]{article}\n\\usepackage[margin=0.5in]{geometry}\n\\usepackage{enumitem}\n\\setlength{\\parindent}{0pt}\n\\begin{document}\n\\begin{center}\n{\\Huge \\textbf{\\textsc{${firstName} ${lastName}}}} \\\\\n${phone} $\\cdot$ ${email} $\\cdot$ ${location}\n\\end{center}\n\\vspace{0.5em}\n\\textbf{OBJECTIVE:} % Insert summary here \\\\\n\\vspace{0.5em} \\hrule \\vspace{0.5em}\n\\textbf{EXPERIENCE} \\\\\n% Format: \\textbf{Company} -- Job Title \\hfill Dates\\\\ \\begin{itemize} \\setlength\\itemsep{-0.2em} \\item ... \\end{itemize}\n\\vspace{0.5em} \\hrule \\vspace{0.5em}\n\\textbf{TECHNICAL SKILLS} \\\\\n% Insert skills here\n\\end{document}`;
    }

    const systemInstruction = `
[ROLE] You are an Elite LaTeX Architecture Engineer for LORD AI.
[TASK] Generate a complete, 100% ATS-Compliant LaTeX resume.
${keywordInstruction}

[STRICT TEMPLATE COMPLIANCE]
You MUST use the exact skeleton below. Do not change the document class, packages, or header. Fill in the sections using the provided JSON data.
You MUST escape all LaTeX special characters (%, &, $, #, _).

[SKELETON TO FILL]
${templateSkeleton}

OUTPUT ONLY THE RAW LATEX STRING. NO MARKDOWN WRAPPERS (\`\`\`latex). NO EXPLANATIONS.
`;

    // Race the models to kill latency
    const runModelRequest = async (modelName: string) => {
      const response = await openai.chat.completions.create({
        model: modelName,
        messages: [
          { role: "system", content: systemInstruction },
          { role: "user", content: `JSON Resume Data: ${JSON.stringify(resumeData)}` }
        ],
        temperature: 0.1,
        max_tokens: 3500,
      }, {
        headers: { "HTTP-Referer": "http://localhost:3000", "X-Title": "LORD AI LaTeX Generator" },
        timeout: 25000 
      });

      let text = response.choices[0]?.message?.content || "";
      return text.replace(/```latex/g, '').replace(/```/g, '').trim();
    };

    const promises = LATEX_MODEL_POOL.map(model => runModelRequest(model));
    const generatedResumeLatex = await Promise.any(promises);

    return NextResponse.json({ 
      latex: generatedResumeLatex, 
      coverLetterLatex: fullCoverLetterLatex.trim() 
    });

  } catch (error: any) {
    console.error("Stage 3 LaTeX Vault Error:", error);
    return NextResponse.json({ error: "Template Injector failed.", details: error.message }, { status: 500 });
  }

  
}