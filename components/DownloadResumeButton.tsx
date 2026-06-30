"use client";

import React, { useState } from 'react';
// FIX: Pointing exactly to where your utils folder is located inside the app directory
import { generateLocalPDF } from '../app/utils/pdfCompiler';

interface DownloadResumeButtonProps {
  latexString: string;
}

export default function DownloadResumeButton({ latexString }: DownloadResumeButtonProps) {
  const [isCompiling, setIsCompiling] = useState(false);

  const handleDownload = async () => {
    if (!latexString) {
      alert("No document data generated yet.");
      return;
    }

    setIsCompiling(true);

    // Triggers the 100% free, serverless browser compilation
    const result = await generateLocalPDF(latexString, "MAIN_Resume_Assistant_LORD_AI.pdf");

    if (!result.success) {
      alert(`Compilation failed: ${result.error}`);
    }

    setIsCompiling(false);
  };

  return (
    <button
      onClick={handleDownload}
      disabled={isCompiling || !latexString}
      className={`px-6 py-3 font-semibold text-white rounded-lg transition-all ${
        isCompiling
          ? "bg-gray-500 cursor-not-allowed"
          : "bg-blue-600 hover:bg-blue-700 shadow-md"
      }`}
    >
      {isCompiling ? (
        <span className="flex items-center gap-2">
          <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Compiling Securely...
        </span>
      ) : (
        "Download Optimized Resume"
      )}
    </button>
  );
  
}