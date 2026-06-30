import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY || "",
});

export const maxDuration = 20;
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    // SMART CUT: Accept both standard raw experience and the new structured dual-payload
    const baseExperience = body.baseExperience || body.raw_experience || body.rawExperience || body.raw_text;
    const targetGap = body.targetGap || ""; 
    const tone = body.tone || "technical";

    if (!baseExperience) {
      return NextResponse.json({ error: "Missing required experience tracking strings." }, { status: 400 });
    }

    // SMART CUT: Dynamic System Instruction explicitly built to prevent context hallucination
    const systemInstruction = targetGap 
      ? `You are an elite corporate technical recruiter and ATS optimization engine. 
         Your task is to UPGRADE the candidate's base experience by explicitly integrating the target ATS skill gap.
         CRITICAL RULES:
         1. Seamlessly weave the target skill gap into the base experience context.
         2. Maintain a highly "${tone}" and analytical tone.
         3. DO NOT hallucinate fake numbers, percentages, or unrelated technologies not implied by the gap or base experience.
         4. Return your answer strictly as a valid, raw JSON array of 3 strings. Do not use markdown code tags.
         ["Bullet line 1...", "Bullet line 2...", "Bullet line 3..."]`
      : `You are an elite corporate technical recruiter. 
         Rewrite the experience details into exactly 3 professional resume bullet lines optimized for a "${tone}" profile tone focus.
         Return your answer strictly as a valid, raw JSON array of 3 strings. Do not use markdown code tags.
         ["Bullet line 1...", "Bullet line 2...", "Bullet line 3..."]`;

    // Separate the variables clearly for the LLM
    const userContent = targetGap 
      ? `BASE EXPERIENCE:\n${baseExperience}\n\nTARGET ATS SKILL GAP TO INTEGRATE:\n${targetGap}`
      : `CONTEXT DETAILS:\n${baseExperience}`;

    let response;
    let attempts = 0;
    const maxAttempts = 2;

    while (attempts < maxAttempts) {
      try {
        response = await openai.chat.completions.create({
          model: "openrouter/free",
          messages: [
            { role: "system", content: systemInstruction },
            { role: "user", content: userContent }
          ],
          temperature: 0.5,
          max_tokens: 350,
        }, {
          headers: {
            "HTTP-Referer": "http://localhost:3000",
            "X-Title": "LORD AI Resume Assistant"
          }
        });
        break; 
      } catch (err) {
        attempts++;
        if (attempts >= maxAttempts) throw err;
        console.warn(`Bullet generation attempt ${attempts} failed. Retrying internal link circuit...`);
      }
    }

    let responseText = response?.choices[0]?.message?.content || "[]";
    
    const firstBracket = responseText.indexOf('[');
    const lastBracket = responseText.lastIndexOf(']');
    if (firstBracket !== -1 && lastBracket !== -1) {
      responseText = responseText.substring(firstBracket, lastBracket + 1);
    }

    const parsedArray = JSON.parse(responseText.trim());
    return NextResponse.json({ bullets: parsedArray });

  } catch (error: any) {
    console.error("Bullet Route Shield Failure:", error);
    // SMART CUT: Destroyed the fake success fallback. Now returning a strict 500 error for the UI to handle gracefully.
    return NextResponse.json(
      { error: "AI Engine generation failed or timed out. Please try again." }, 
      { status: 500 }
    );
  }
}