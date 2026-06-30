import { BusyTexRunner, PdfLatex } from 'texlyre-busytex';

export interface CompilerResult {
  success: boolean;
  error?: string;
}

/**
 * MAIN Resume Assistant by LORD AI - WASM COMPILER
 * Architecture: 100% Client-Side / Industrial-Grade / Cache-Busted
 */
export const generateLocalPDF = async (
  latexSource: string, 
  filename = "MAIN_Resume_Assistant_by_LORD_AI.pdf",
  userPhoto?: File | Blob | null
): Promise<CompilerResult> => {
  
  if (typeof window === 'undefined') {
    return { success: false, error: "Compiler cannot run on the server." };
  }

  try {
    console.log("[LORD AI] Initializing WASM Browser Engine...");
    
    const runner = new BusyTexRunner({ 
      busytexBasePath: '/core/busytex' 
    });
    
    await runner.initialize();
    const compiler = new PdfLatex(runner);

    console.log("[LORD AI] Fetching core regional assets into compilation stream...");
    
    const coreAssets = [
      'moderncv.cls',
      'moderncvstylecontemporary.sty',
      'titlesec.sty',
      'enumitem.sty',
      'xcolor.sty'
    ];

    let vfsInjection = "";

    // FIXED PATH: Pointing exactly to /core/busytex/latex-assets/ where your files live
    const assetPromises = coreAssets.map(async (assetName) => {
      const fetchUrl = `/core/busytex/latex-assets/${assetName}?v=${Date.now()}`;
      const response = await fetch(fetchUrl, { cache: 'no-store' });
      
      if (!response.ok) {
        throw new Error(`CRITICAL FAULT: Missing core asset -> ${assetName} at path ${fetchUrl}`);
      }
      
      const text = await response.text();
      
      if (text.trim().startsWith("<!DOCTYPE html>")) {
        throw new Error(`CRITICAL FAULT: Next.js returned a 404 HTML page instead of ${assetName}.`);
      }

      vfsInjection += `\\begin{filecontents*}{${assetName}}\n${text}\n\\end{filecontents*}\n\n`;
    });

    await Promise.all(assetPromises);

    const additionalFiles: { path: string; content: string | Uint8Array }[] = [];

    if (userPhoto) {
      console.log("[LORD AI] Processing candidate photograph...");
      const photoBuffer = await userPhoto.arrayBuffer();
      additionalFiles.push({
        path: 'candidate-profile.jpg',
        content: new Uint8Array(photoBuffer)
      });
    }

    const finalLatexSource = vfsInjection + latexSource;

    console.log("[LORD AI] Executing Zero-Cost Compilation...");

    const result = await compiler.compile({ 
      input: finalLatexSource,
      additionalFiles: additionalFiles 
    });

    if (result.success && result.pdf) {
      const pdfData = new Uint8Array(result.pdf);
      const blob = new Blob([pdfData], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      
      document.body.appendChild(link);
      link.click();
      
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 100);
      
      return { success: true };
    } else {
      console.error("WASM Internal Compilation Log:", result.log);
      const match = result.log?.match(/! LaTeX Error:.*|! Undefined control sequence.*/g);
      const exactError = match ? match[0] : "Check browser console for stack trace.";
      
      return { 
        success: false, 
        error: `Compiler Engine Failed:\n${exactError}` 
      };
    }
  } catch (error: any) {
    console.error("WASM Initialization Fatal Error:", error);
    return { 
      success: false, 
      error: error.message || "Critical error initializing the browser compilation engine." 
    };
  }
};