import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY || "",
});

export const maxDuration = 45;
export const dynamic = 'force-dynamic';

const ELITE_MODEL_POOL = [
  "openai/gpt-oss-120b:free",               
  "nvidia/nemotron-3-super-120b-a12b:free", 
  "meta-llama/llama-3.3-70b-instruct:free", 
  "google/gemma-4-31b-it:free",             
  "qwen/qwen-2.5-72b-instruct:free"         
];

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { resumeText, jobDescription, experienceLevel, targetMarket, themeColor } = body;

    if (!resumeText || !jobDescription) {
      return NextResponse.json({ error: "Missing parameter details." }, { status: 400 });
    }

    const systemInstruction = `
[ROLE]
You are a Principal Technical Recruiter and Elite Executive Resume Architect for LORD AI. You specialize in algorithmic ATS optimization and high-impact metric-driven copywriting.

[CONTEXT]
Target Market: ${targetMarket || 'Global'}
Candidate Experience Level: ${experienceLevel || 'Professional'}

[OBJECTIVE]
Generate a hyper-strict, metric-driven JSON payload strictly mapping to our 9-Module career package framework. Do not hallucinate.

[REQUIREMENTS & CONSTRAINTS]
- Constraints: Strict JSON output only. No markdown wrappers around the JSON.
- Data Purity: DO NOT write "Not Provided", "N/A", or "None". Leave missing strings EMPTY ("").
- Module 8 (Interview Prep): You MUST generate EXACTLY 10 questions. 5 must have "type": "Technical" and 5 must have "type": "Behavioral".
- Module 5 (Optimized Resume): Provide a fully rewritten resume in clean markdown text (No markdown tables).
- AGGRESSIVE QUANTIFICATION: EVERY bullet point under "Experience" and "Projects" MUST end with a hard, quantifiable metric (%, $, time saved, latency reduced).
- INTELLIGENT EXTRAPOLATION: If the candidate's raw resume lacks numbers, you MUST logically extrapolate realistic, industry-standard metrics based on the specific technologies they used. Do not leave any bullet point un-quantified.
- KEYWORD INJECTION: You MUST proactively weave missing critical skills logically derived from the Target Job Description directly into the candidate's experience bullets to ensure a 100% ATS keyword match.
- Module 9 (Advanced Evaluation): Provide a deep structural analysis of the candidate's alignment.

[OUTPUT FORMAT]
Return ONLY a valid, minified JSON object matching this exact structure:

{    
  "cover_letter_preview": "A 2-paragraph highly professional cover letter synthesis for UI preview.",
  "linkedin_headline": "string",
  "linkedin_about": {
    "act_1_focus": "string",
    "act_2_wins": "string",
    "act_3_toolchain": "string"
  },
  "interview_questions": [
    {
      "id": 1,
      "type": "Behavioral or Technical",
      "scenario_context": "string",
      "question": "string",
      "star_target_focus": "string"
    }
  ],
  "optimized_markdown_resume": "string",
  "advanced_evaluation": {
    "score_breakdown": "string",
    "keyword_density_report": "string",
    "recruiter_review": "string",
    "auto_improvements": ["string", "string"]
  },
  "resume_data": {
    "target_role": "string",
    "professional_summary": "string",
    "technical_skills": "string",
    "experience": [
      {
        "job_title": "string",
        "company": "string",
        "location": "string",
        "dates": "string",
        "responsibilities": ["string", "string"]
      }
    ],
    "education": [
      {
        "degree": "string",
        "university": "string",
        "location": "string",
        "dates": "string"
      }
    ],
    "projects": [
      {
        "title": "string",
        "tech_stack": "string",
        "dates": "string",
        "description": ["string"]
      }
    ]
  }
}
    `;

    console.log(`[LordForge Core] Firing Concurrent Race for 9-Module Payload...`);

    const runModelRequest = async (modelName: string) => {
      const response = await openai.chat.completions.create({
        model: modelName,
        messages: [
          { role: "system", content: systemInstruction },
          { role: "user", content: `RESUME SCRIPT:\n${resumeText}\n\nTARGET JOB DESCRIPTION:\n${jobDescription}` }
        ],
        temperature: 0.2, 
        max_tokens: 3000, 
      }, {
        headers: { "HTTP-Referer": "http://localhost:3000", "X-Title": "LORD AI 9-Module Generator" },
        timeout: 20000 
      });

      let responseText = response.choices[0]?.message?.content || "";
      const firstBrace = responseText.indexOf('{');
      const lastBrace = responseText.lastIndexOf('}');
      if (firstBrace !== -1 && lastBrace !== -1) {
        responseText = responseText.substring(firstBrace, lastBrace + 1);
      }

      const parsed = JSON.parse(responseText.trim());
      if (!parsed.interview_questions || parsed.interview_questions.length < 5) {
         throw new Error(`Model ${modelName} failed to provide the mandatory 10 questions.`);
      }
      return parsed;
    };

    let rawParsed;
    try {
      const promises = ELITE_MODEL_POOL.map(model => runModelRequest(model));
      rawParsed = await Promise.any(promises);
    } catch (aggregateError) {
      console.error("❌ All models failed.", aggregateError);
      return NextResponse.json(getSafeFallbackPackage());
    }

    // --- EXTRACT METRICS & BUILD LATEX ---
    const resData = rawParsed.resume_data || {};
    const safeSummary = escapeLatex(resData.professional_summary) || "";
    const safeSkills = escapeLatex(resData.technical_skills) || "";
    const targetRole = escapeLatex(resData.target_role) || "Professional";
    
    const appNameClean = "Applicant Name";
    const nameParts = appNameClean.split(' ');
    const firstName = escapeLatex(nameParts[0]);
    const lastName = nameParts.length > 1 ? escapeLatex(nameParts.slice(1).join(' ')) : "";
    const phone = "+0000000000";
    const email = "email@example.com";
    const userLocation = "City, Country";
    const userColor = themeColor || "cerulean"; 

    // --- TEMPLATE ENGINES ---
    const fullResumeLatex = generateResumeLatex(targetMarket, userColor, firstName, lastName, targetRole, userLocation, phone, email, safeSummary, safeSkills, resData);
    const coverLetterLatex = generateCoverLetterLatex(targetMarket, userColor, firstName, lastName, userLocation, phone, email, escapeLatex(rawParsed.cover_letter_preview));

    // MAP FINAL PAYLOAD
    const finalParsedData = {
      coverLetter: rawParsed.cover_letter_preview || "Cover letter preview prepared.",
      linkedinHeadline: rawParsed.linkedin_headline || "",
      linkedinAbout: `${rawParsed.linkedin_about?.act_1_focus || ""} ${rawParsed.linkedin_about?.act_2_wins || ""}`.trim(),
      interviewQuestions: rawParsed.interview_questions || [],
      optimizedResume: rawParsed.optimized_markdown_resume || "",
      advancedEvaluation: {
        scoreBreakdown: rawParsed.advanced_evaluation?.score_breakdown || "",
        keywordDensity: rawParsed.advanced_evaluation?.keyword_density_report || "",
        recruiterReview: rawParsed.advanced_evaluation?.recruiter_review || "",
        autoImprovements: rawParsed.advanced_evaluation?.auto_improvements || []
      },
      resumeLatex: fullResumeLatex,
      coverLetterLatex: coverLetterLatex
    };

    return NextResponse.json(finalParsedData);

  } catch (error: any) {
    console.error("Critical Global Asset Engine Fault:", error);
    return NextResponse.json(getSafeFallbackPackage());
  }
}

function generateResumeLatex(market: string, color: string, fn: string, ln: string, role: string, loc: string, phone: string, email: string, summary: string, skills: string, resData: any) {
    let fullResumeLatex = "";

    if (market === "European") {
      let eurExperience = "";
      if (Array.isArray(resData.experience)) {
        eurExperience = resData.experience.map((exp: any) => {
          const bullets = Array.isArray(exp.responsibilities) ? exp.responsibilities.map((r: string) => `\\item ${escapeLatex(r)}`).join('\n') : "";
          return `\\cventry{${escapeLatex(exp.dates) || ""}}{${escapeLatex(exp.job_title) || ""}}{${escapeLatex(exp.company) || ""}}{${escapeLatex(exp.location) || ""}}{}{Key Achievements:\\newline{}\\begin{itemize}\n${bullets}\n\\end{itemize}}`;
        }).join('\n\n');
      }

      let eurEducation = "";
      if (Array.isArray(resData.education)) {
        eurEducation = resData.education.map((edu: any) => {
          return `\\cventry{${escapeLatex(edu.dates) || ""}}{${escapeLatex(edu.degree) || ""}}{${escapeLatex(edu.university) || ""}}{${escapeLatex(edu.location) || ""}}{}{}`;
        }).join('\n');
      }

      let eurProjects = "";
      if (Array.isArray(resData.projects)) {
        eurProjects = resData.projects.map((proj: any) => {
          const bullets = Array.isArray(proj.description) ? proj.description.map((r: string) => `\\item ${escapeLatex(r)}`).join('\n') : "";
          return `\\cventry{${escapeLatex(proj.dates) || ""}}{${escapeLatex(proj.title) || ""}}{${escapeLatex(proj.tech_stack) || ""}}{}{}{\\begin{itemize}\n${bullets}\n\\end{itemize}}`;
        }).join('\n\n');
      }

      fullResumeLatex = `%% start of file \`main.tex\`.
%% European Standard 
%% Optimized for MAIN Resume Assistant AND then by LORD AI

\\documentclass[11pt,a4paper,sans]{moderncv} 
\\moderncvstyle[]{contemporary}                       
\\moderncvcolor{${color}}                               

\\usepackage[hmargin=0.5in,vmargin=10pt]{geometry}  

\\ifxetexorluatex
  \\usepackage{fontspec}
  \\usepackage{unicode-math}
  \\defaultfontfeatures{Ligatures=TeX}
  \\setmainfont{Latin Modern Roman}
  \\setsansfont{Latin Modern Sans}
  \\setmonofont{Latin Modern Mono}
  \\setmathfont{Latin Modern Math}
\\else
  \\usepackage[utf8]{inputenc}
  \\usepackage[T1]{fontenc}
  \\usepackage{lmodern}
\\fi

\\usepackage[english]{babel} 

\\name{${fn}}{${ln}}
\\title{${role}}                                                             
\\address{${loc}}{}{}
\\phone[mobile]{${phone}}                   
\\email{${email}}                                                       
                     
\\begin{document}
\\makecvtitle

\\section{Professional Summary}
\\cvitem{}{${summary}}

\\section{Experience}
${eurExperience}

\\section{Education}
${eurEducation}

\\section{Projects}
${eurProjects}

\\section{Technical Skills}
\\cvitem{Skills}{${skills}}

\\clearpage
\\end{document}`;

    } else if (market === "US/Canada") {
      let usExperience = "";
      if (Array.isArray(resData.experience)) {
        usExperience = resData.experience.map((exp: any) => {
          const bullets = Array.isArray(exp.responsibilities) ? exp.responsibilities.map((r: string) => `\\item ${escapeLatex(r)}`).join('\n') : "";
          return `\\noindent\\textbf{${escapeLatex(exp.company)}} \\hfill ${escapeLatex(exp.location)}\\\\
\\noindent\\textsc{${escapeLatex(exp.job_title)}} \\hfill \\textit{${escapeLatex(exp.dates)}}\\\\
\\vspace{-1.5em}
\\begin{itemize}
  \\setlength\\itemsep{-0.2em}
${bullets}
\\end{itemize}
\\vspace{0.5em}`;
        }).join('\n');
      }

      fullResumeLatex = `\\documentclass[10pt,letterpaper]{article}
\\usepackage[margin=0.5in]{geometry}
\\usepackage{enumitem}
\\usepackage{hyperref}
\\usepackage{titlesec}
\\setlength{\\parindent}{0pt}

\\titleformat{\\section}{\\large\\bfseries\\uppercase}{}{0em}{}[\\titlerule]
\\titlespacing{\\section}{0pt}{10pt}{5pt}

\\begin{document}

\\begin{center}
  {\\Huge \\textbf{${fn} ${ln}}} \\\\
  \\vspace{0.2em}
  {\\large \\textsc{${role}}} \\\\
  \\vspace{0.2em}
  ${loc} | ${phone} | ${email}
\\end{center}

\\vspace{0.5em}
\\section*{Summary}
${summary}

\\section*{Work Experience}
${usExperience}

\\section*{Technical Skills}
${skills}

\\section*{Education}
${Array.isArray(resData.education) ? resData.education.map((edu: any) => `\\noindent\\textbf{${escapeLatex(edu.university)}} \\hfill ${escapeLatex(edu.dates)} \\\\ \\noindent\\textit{${escapeLatex(edu.degree)}} \\hfill ${escapeLatex(edu.location)} \\vspace{0.5em}`).join('\n') : ""}

\\end{document}`;

    } else {
      let asiaExperience = "";
      if (Array.isArray(resData.experience)) {
        asiaExperience = resData.experience.map((exp: any) => {
          const bullets = Array.isArray(exp.responsibilities) ? exp.responsibilities.map((r: string) => `\\item ${escapeLatex(r)}`).join('\n') : "";
          return `\\noindent\\textbf{${escapeLatex(exp.job_title)}}\\\\
\\textit{${escapeLatex(exp.company)}} \\hfill ${escapeLatex(exp.dates)}
\\vspace{-0.5em}
\\begin{itemize}[leftmargin=*]
  \\setlength\\itemsep{-0.2em}
${bullets}
\\end{itemize}
\\vspace{0.5em}`;
        }).join('\n');
      }

      fullResumeLatex = `\\documentclass[10pt,a4paper]{article}
\\usepackage[margin=0.5in]{geometry}
\\usepackage{enumitem}
\\usepackage{hyperref}
\\usepackage{titlesec}
\\usepackage{xcolor}

\\definecolor{darkblue}{RGB}{0,0,139}
\\titleformat{\\section}{\\large\\bfseries\\color{darkblue}\\uppercase}{}{0em}{}[\\titlerule]
\\setlength{\\parindent}{0pt}

\\begin{document}

{\\Huge \\textbf{${fn} ${ln}}} \\\\
\\vspace{0.2em}
\\textbf{${role}} \\\\
${email} $\\cdot$ ${phone} $\\cdot$ ${loc} \\\\
\\vspace{1em}

\\begin{minipage}[t]{0.65\\textwidth}
\\section*{Work Experience}
${asiaExperience}

\\section*{Education}
${Array.isArray(resData.education) ? resData.education.map((edu: any) => `\\noindent\\textbf{${escapeLatex(edu.degree)}}\\\\ \\textit{${escapeLatex(edu.university)}} \\hfill ${escapeLatex(edu.dates)} \\vspace{0.5em}`).join('\n') : ""}
\\end{minipage}
\\hfill
\\begin{minipage}[t]{0.30\\textwidth}
\\section*{Skills}
${skills}

\\section*{Profile}
${summary}
\\end{minipage}

\\end{document}`;
    }
    
    return fullResumeLatex;
}

function generateCoverLetterLatex(market: string, color: string, fn: string, ln: string, loc: string, phone: string, email: string, bodyText: string) {
    if (market === "European") {
        return `\\documentclass[11pt,a4paper,sans]{moderncv} 
\\moderncvstyle{contemporary}                       
\\moderncvcolor{${color}}                               
\\usepackage[hmargin=1in,vmargin=1in]{geometry}  

\\name{${fn}}{${ln}}
\\address{${loc}}{}{}
\\phone[mobile]{${phone}}                   
\\email{${email}}                                                       

\\begin{document}
\\recipient{Hiring Manager}{Target Company}
\\date{\\today}
\\opening{Dear Hiring Manager,}
\\closing{Sincerely,}

\\makelettertitle

${bodyText}

\\vspace{0.5cm}
\\makeletterclosing

\\end{document}`;
    } else if (market === "US/Canada") {
        return `\\documentclass[10pt,letterpaper]{article}
\\usepackage[margin=1in]{geometry}
\\usepackage{hyperref}
\\setlength{\\parindent}{0pt}
\\setlength{\\parskip}{1em}

\\begin{document}

\\begin{center}
  {\\Huge \\textbf{${fn} ${ln}}} \\\\ \\vspace{0.1in}
  ${loc} | ${phone} | \\href{mailto:${email}}{${email}}
\\end{center}
\\vspace{0.2in}

\\today \\vspace{0.1in}\\\\
Hiring Manager\\\\
Target Company \\vspace{0.1in}\\\\
\\textbf{Re: Job Application} \\vspace{0.1in}\\\\
Dear Hiring Manager,\\\\

${bodyText}\\\\

Sincerely,\\\\
${fn} ${ln}
\\end{document}`;
    } else {
        return `\\documentclass[10pt,a4paper]{article}
\\usepackage[margin=1in]{geometry}
\\usepackage{hyperref}
\\setlength{\\parindent}{0pt}
\\setlength{\\parskip}{0.8em}

\\begin{document}

\\textbf{\\LARGE ${fn} ${ln}} \\\\
\\rule{\\textwidth}{0.4pt} \\\\
${loc} | ${phone} | ${email} \\vspace{0.2in}\\\\

\\today \\vspace{0.1in}\\\\
\\textbf{Hiring Manager}\\\\
Target Company \\vspace{0.2in}\\\\
Dear Hiring Manager,\\\\

${bodyText}\\\\

Sincerely,\\\\
${fn} ${ln}
\\end{document}`;
    }
}

function escapeLatex(text: string | undefined | null) {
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
}

function getSafeFallbackPackage() {
  return {
    coverLetter: "[Fallback]",
    linkedinHeadline: "",
    linkedinAbout: "",
    interviewQuestions: [],
    optimizedResume: "Error compiling markdown resume.",
    advancedEvaluation: null,
    resumeLatex: "\\documentclass{article}\\begin{document}Fallback Engine Engaged\\end{document}",
    coverLetterLatex: "\\documentclass{article}\\begin{document}Fallback Engine Engaged\\end{document}"
  };
}