import { NextResponse } from 'next/server';

const API_KEY = process.env.CLOUDCONVERT_API_KEY;

export const maxDuration = 60; // CloudConvert might take a few seconds

export async function POST(req: Request) {
  try {
    const { latex, filename } = await req.json();

    if (!latex) {
      return NextResponse.json({ error: "No LaTeX source provided." }, { status: 400 });
    }

    // 1. Create a Job
    const jobResponse = await fetch('https://api.cloudconvert.com/v2/jobs', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        tasks: {
          'import-my-file': {
            operation: 'import/raw',
            file: latex,
            filename: 'main.tex'
          },
          'convert-my-file': {
            operation: 'convert',
            input: 'import-my-file',
            output_format: 'pdf',
            engine: 'pdflatex'
          },
          'export-my-file': {
            operation: 'export/url',
            input: 'convert-my-file'
          }
        }
      })
    });

    const jobData = await jobResponse.json();
    if (!jobResponse.ok) {
        console.error("CloudConvert Job Creation Error:", jobData);
        throw new Error("Failed to initialize PDF conversion job.");
    }

    // 2. Poll for the job status (wait for the conversion to finish)
    let jobId = jobData.data.id;
    let jobStatus = 'waiting';
    let pdfUrl = '';

    while (jobStatus !== 'finished' && jobStatus !== 'error') {
      const statusResponse = await fetch(`https://api.cloudconvert.com/v2/jobs/${jobId}`, {
        headers: { 'Authorization': `Bearer ${API_KEY}` }
      });
      const statusData = await statusResponse.json();
      jobStatus = statusData.data.status;
      
      if (jobStatus === 'finished') {
        const exportTask = statusData.data.tasks.find((t: any) => t.name === 'export-my-file');
        pdfUrl = exportTask.result.files[0].url;
      } else {
        await new Promise(resolve => setTimeout(resolve, 1000)); // Poll every 1s
      }
    }

    if (!pdfUrl) throw new Error("Conversion failed or timed out.");

    // 3. Download the finished PDF and pipe it to the frontend
    const pdfResponse = await fetch(pdfUrl);
    const pdfBuffer = await pdfResponse.arrayBuffer();

    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${filename || 'LORD_AI_Document'}.pdf"`,
      },
    });

  } catch (error: any) {
    console.error("CloudConvert Compilation Error:", error);
    return NextResponse.json({ error: error.message || "Failed to compile via CloudConvert." }, { status: 500 });
  }

  
}