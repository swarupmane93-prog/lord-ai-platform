import { NextResponse } from 'next/server';
import PDFParser from 'pdf2json';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;

    if (!file) return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    if (file.size > MAX_FILE_SIZE) return NextResponse.json({ error: "File too large" }, { status: 413 });

    const buffer = Buffer.from(await file.arrayBuffer());
    let extractedText = "";

    // 1. PDF LANE (With Safe Decoding)
    if (file.type === 'application/pdf') {
      extractedText = await new Promise((resolve, reject) => {
        const pdfParser = new (PDFParser as any)();
        
        pdfParser.on("pdfParser_dataError", (errData: any) => reject(errData.parserError));
        pdfParser.on("pdfParser_dataReady", (pdfData: any) => {
          try {
            const text = pdfData.Pages.map((page: any) => 
              page.Texts.map((t: any) => {
                const raw = t.R?.[0]?.T || "";
                // SAFE DECODER: If decodeURIComponent fails, return raw string
                try {
                  return decodeURIComponent(raw);
                } catch (e) {
                  return raw; 
                }
              }).join(" ")
            ).join("\n");
            resolve(text);
          } catch (e) {
            reject(new Error("PDF Parsing structure invalid."));
          }
        });

        pdfParser.parseBuffer(buffer);
      });
    } 
    // 2. DOCX LANE
    else if (file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
      const mammoth = require('mammoth');
      const result = await mammoth.extractRawText({ buffer });
      extractedText = result.value;
    } else {
      return NextResponse.json({ error: "Unsupported file type." }, { status: 415 });
    }

    return NextResponse.json({ text: extractedText.trim() });
    
  } catch (error: any) {
    console.error("Critical Parsing Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}