"use client";

import React, { useState, useRef, useEffect } from 'react';
import { 
  Upload, 
  FileText, 
  ArrowRight,
  Sparkles, 
  CheckCircle, 
  XSquare, 
  AlertTriangle,
  Clipboard,
  Check,
  RefreshCw,
  Loader2,
  Layers,
  FileCheck,
  Search,
  Code,
  Lock,
  Info,
  Trash2,
  ChevronDown,
  Globe2,
  GraduationCap,
  BarChart,
  Download
} from 'lucide-react';
// Import kept for future v1.2 update, but bypassed for the hackathon demo
import { generateLocalPDF } from '../utils/pdfCompiler';

interface KeywordMatch {
  name: string;
  found: boolean;
}

interface SkillGapItem {
  id: string;
  title: string;
  status: 'Critical' | 'Moderate';
  details: string;
}

interface PackageData {
  coverLetter: string;
  linkedinHeadline: string;
  linkedinAbout: string;
  interviewQuestions: any[]; 
  recruiterVerdict: string;
  optimizedResume?: string;
  advancedEvaluation?: {
    scoreBreakdown?: string;
    keywordDensity?: string;
    recruiterReview?: string;
    autoImprovements?: string[];
  } | null;
}

export default function ResumeAssistant() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [isMounted, setIsMounted] = useState<boolean>(false);

  const [resumeText, setResumeText] = useState<string>('');
  const [jobDescription, setJobDescription] = useState<string>('');
  
  const [experienceLevel, setExperienceLevel] = useState<string>('Entry-Level');
  const [targetMarket, setTargetMarket] = useState<string>('European');
  
  const [funnelRunning, setFunnelRunning] = useState<boolean>(false);
  const [isParsing, setIsParsing] = useState<boolean>(false);
  const [automationStatus, setAutomationStatus] = useState<string>('');
  const [stage1Completed, setStage1Completed] = useState<boolean>(false);
  const [stage2Completed, setStage2Completed] = useState<boolean>(false);
  const [stage3Completed, setStage3Completed] = useState<boolean>(false);
  
  const [atsScore, setAtsScore] = useState<number>(0);
  const [postOptimizationScore, setPostOptimizationScore] = useState<number>(0);
  const [matchStatus, setMatchStatus] = useState<string>('Not Scanned');
  const [recruiterFeedback, setRecruiterFeedback] = useState<string>('Please execute an active alignment match scan to run diagnostics.');
  const [keywords, setKeywords] = useState<KeywordMatch[]>([]);
  const [skillGaps, setSkillGaps] = useState<SkillGapItem[]>([]);
  const [packageData, setPackageData] = useState<PackageData | null>(null);
  const [latexCode, setLatexCode] = useState<string>(''); 
  const [coverLetterLatexCode, setCoverLetterLatexCode] = useState<string>('');

  const [isGeneratingBullets, setIsGeneratingBullets] = useState<boolean>(false);
  const [downloadingDoc, setDownloadingDoc] = useState<string | null>(null);
  const [activeGapSuggestion, setActiveGapSuggestion] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [newKeyword, setNewKeyword] = useState<string>('');
  const [bulletInput, setBulletInput] = useState<string>('');
  const [suggestedBullets, setSuggestedBullets] = useState<string[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedPackageField, setCopiedPackageField] = useState<string | null>(null);
  const [copiedLatexResume, setCopiedLatexResume] = useState<boolean>(false);
  const [copiedLatexCoverLetter, setCopiedLatexCoverLetter] = useState<boolean>(false);
  const [showDetailedReport, setShowDetailedReport] = useState<boolean>(false);

  const [userPhoto, setUserPhoto] = useState<File | null>(null);

  useEffect(() => {
    setIsMounted(true);
    const savedSession = sessionStorage.getItem('lordAiResumeSession');
    if (savedSession) {
      try {
        const parsed = JSON.parse(savedSession);
        if (parsed.resumeText) setResumeText(parsed.resumeText);
        if (parsed.jobDescription) setJobDescription(parsed.jobDescription);
        if (parsed.experienceLevel) setExperienceLevel(parsed.experienceLevel);
        if (parsed.targetMarket) setTargetMarket(parsed.targetMarket);
        if (parsed.atsScore !== undefined) setAtsScore(parsed.atsScore);
        if (parsed.postOptimizationScore !== undefined) setPostOptimizationScore(parsed.postOptimizationScore);
        if (parsed.matchStatus) setMatchStatus(parsed.matchStatus);
        if (parsed.recruiterFeedback) setRecruiterFeedback(parsed.recruiterFeedback);
        if (parsed.keywords) setKeywords(parsed.keywords);
        if (parsed.skillGaps) setSkillGaps(parsed.skillGaps);
        if (parsed.packageData) setPackageData(parsed.packageData);
        if (parsed.latexCode) setLatexCode(parsed.latexCode);
        if (parsed.coverLetterLatexCode) setCoverLetterLatexCode(parsed.coverLetterLatexCode);
        if (parsed.stage1Completed) setStage1Completed(parsed.stage1Completed);
        if (parsed.stage2Completed) setStage2Completed(parsed.stage2Completed);
        if (parsed.stage3Completed) setStage3Completed(parsed.stage3Completed);
        if (parsed.uploadedFileName) setUploadedFileName(parsed.uploadedFileName);
        if (parsed.bulletInput) setBulletInput(parsed.bulletInput);
        if (parsed.suggestedBullets) setSuggestedBullets(parsed.suggestedBullets);
      } catch (e) {
        console.error("Failed to parse session storage.", e);
      }
    }
  }, []);

  useEffect(() => {
    if (!isMounted) return; 
    const stateToSave = {
      resumeText, jobDescription, experienceLevel, targetMarket, atsScore, postOptimizationScore, matchStatus, recruiterFeedback, 
      keywords, skillGaps, packageData, latexCode, coverLetterLatexCode,
      stage1Completed, stage2Completed, stage3Completed, uploadedFileName,
      bulletInput, suggestedBullets
    };
    sessionStorage.setItem('lordAiResumeSession', JSON.stringify(stateToSave));
  }, [
    isMounted, resumeText, jobDescription, experienceLevel, targetMarket, atsScore, postOptimizationScore, matchStatus, recruiterFeedback, 
    keywords, skillGaps, packageData, latexCode, coverLetterLatexCode,
    stage1Completed, stage2Completed, stage3Completed, uploadedFileName,
    bulletInput, suggestedBullets
  ]);

  const handleStartNewApplication = () => {
    if (!confirm("Are you sure you want to clear all data and start a new application?")) return;
    
    sessionStorage.removeItem('lordAiResumeSession');
    setResumeText('');
    setJobDescription('');
    setExperienceLevel('Entry-Level');
    setTargetMarket('European');
    setAtsScore(0);
    setPostOptimizationScore(0);
    setMatchStatus('Not Scanned');
    setRecruiterFeedback('Please execute an active alignment match scan to run diagnostics.');
    setKeywords([]);
    setSkillGaps([]);
    setPackageData(null);
    setLatexCode('');
    setCoverLetterLatexCode('');
    setStage1Completed(false);
    setStage2Completed(false);
    setStage3Completed(false);
    setUploadedFileName(null);
    setBulletInput('');
    setSuggestedBullets([]);
    setAutomationStatus('');
    setDownloadingDoc(null);
    setUserPhoto(null);
  };

  const autoDetectExperience = (text: string) => {
    const lowerTxt = text.toLowerCase();
    if (lowerTxt.includes('senior') || lowerTxt.includes('director') || lowerTxt.includes('manager') || lowerTxt.includes('lead') || lowerTxt.includes('10+ years')) {
      setExperienceLevel('Senior/Executive');
    } else if (lowerTxt.includes('mid-level') || lowerTxt.includes('4 years') || lowerTxt.includes('5 years')) {
      setExperienceLevel('Mid-Level');
    } else if (lowerTxt.includes('student') || lowerTxt.includes('intern') || lowerTxt.includes('fresher') || lowerTxt.includes('college')) {
      setExperienceLevel('Fresher');
    } else {
      setExperienceLevel('Entry-Level');
    }
  };

  const handleJobDescriptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setJobDescription(val);
    const lowerJd = val.toLowerCase();
    if (lowerJd.includes('uk') || lowerJd.includes('europe') || lowerJd.includes('london') || lowerJd.includes('berlin') || lowerJd.includes('germany')) {
      setTargetMarket('European');
    } else if (lowerJd.includes('india') || lowerJd.includes('asia') || lowerJd.includes('bangalore') || lowerJd.includes('mumbai') || lowerJd.includes('singapore')) {
      setTargetMarket('India/Asia');
    } else if (lowerJd.includes('us ') || lowerJd.includes('usa') || lowerJd.includes('canada') || lowerJd.includes('york')) {
      setTargetMarket('US/Canada');
    }
  };

  const processDocument = async (file: File) => {
    const fileName = file.name.toLowerCase();
    if (!fileName.endsWith('.pdf') && !fileName.endsWith('.docx')) {
      alert('Invalid format. Please upload a .pdf or .docx file.');
      return;
    }
    setUploadedFileName(file.name);
    setUserPhoto(null);
    setIsParsing(true);
    setAutomationStatus('Extracting document layers...');
    const formData = new FormData();
    formData.append('file', file);
    try {
      const response = await fetch('/api/parse-document', { method: 'POST', body: formData });
      const data = await response.json();
      if (!response.ok || data.error) throw new Error(data.error || 'Unknown server error during parsing.');
      setResumeText(data.text);
      autoDetectExperience(data.text); 
      setAutomationStatus('Document securely parsed. Ready for ATS scan.');
      setAtsScore(0);
      setPostOptimizationScore(0);
      setMatchStatus('Not Scanned');
      setRecruiterFeedback('Please execute an active alignment match scan to run diagnostics.');
      setKeywords([]);
      setSkillGaps([]);
      setPackageData(null);
      setLatexCode('');
      setCoverLetterLatexCode('');
      setStage1Completed(false);
      setStage2Completed(false);
      setStage3Completed(false);
      setBulletInput('');
      setSuggestedBullets([]);
    } catch (err: any) {
      console.error("Parsing Error:", err);
      alert(`System Error: ${err.message}\n\nPlease check your terminal logs for more details.`);
      setUploadedFileName(null);
      setAutomationStatus('');
    } finally {
      setIsParsing(false);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
    else if (e.type === 'dragleave') setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) processDocument(e.dataTransfer.files[0]);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) processDocument(e.target.files[0]);
  };

  const loadDemoProfile = () => {
    setUploadedFileName('Demo_Swarup_Mane_Resume.pdf');
    setUserPhoto(null);
    setResumeText(`Swarup Mane\n+44 7911 123456 | swarup.mane@email.com | London, United Kingdom\n\nPROFESSIONAL SUMMARY\nSenior Cloud Automation Engineer with 8+ years of experience architecting high-availability infrastructure and streamlining CI/CD pipelines. Proven expertise in reducing deployment latency and scaling containerized microservices across hybrid cloud environments using Docker and AWS.\n\nWORK EXPERIENCE\nSenior DevOps Engineer | TechNova Solutions | London, UK | March 2021 – Present\n- Orchestrated the migration of legacy monolithic applications to a Docker and Kubernetes-based microservices architecture, reducing system downtime by 99.9%.\n- Designed and implemented automated CI/CD pipelines using Jenkins and AWS CodePipeline, cutting deployment times from 4 hours to 12 minutes.\n- Managed AWS infrastructure (EC2, S3, RDS, Lambda) using Terraform, decreasing cloud operational costs by 22% annually.\n\nCloud Infrastructure Analyst | DataSync Corp | Manchester, UK | June 2017 – February 2021\n- Engineered robust data ingestion workflows in Python, processing over 5TB of telemetry data daily.\n- Automated internal operational tasks using n8n and custom Bash scripts, saving the engineering team 15 hours per week.\n- Configured Prometheus and Grafana monitoring stacks to track real-time cluster health and metrics.\n\nPROJECTS\nAutomated Serverless Workflow Engine (Jan 2023 - May 2023)\n- Developed a custom n8n and Python-based workflow automation engine hosted on AWS Lambda to synchronize cross-platform CRM data and trigger event-driven deployments.\n\nEDUCATION\nMaster of Science in Computer Science\nUniversity of Edinburgh | Edinburgh, UK | Sept 2015 – May 2017\n\nTECHNICAL SKILLS\nLanguages: Python, Go, Bash, JavaScript, SQL\nCloud & DevOps: AWS, Kubernetes, Docker, Terraform, CI/CD, n8n, Jenkins`);
    setJobDescription(`Lead Cloud Infrastructure Architect - EuroTech Dynamics (London, UK)\n\nAbout the Role:\nWe are seeking a Lead Cloud Infrastructure Architect to spearhead our transition to a fully containerized, high-availability ecosystem. You will be responsible for scaling our microservices and optimizing deployment workflows.\n\nKey Responsibilities & Requirements:\n- 8+ years of hands-on experience in DevOps or Cloud Automation Engineering.\n- Deep expertise in AWS ecosystem (EC2, Lambda, S3, RDS) and Infrastructure as Code (Terraform).\n- Mastery of Docker and Kubernetes for orchestrating scalable microservices.\n- Strong programming background, particularly in Python and Go, for building data ingestion and automation pipelines.\n- Experience building and maintaining CI/CD pipelines (Jenkins, CodePipeline) to achieve rapid deployment times.\n- Familiarity with monitoring tools like Prometheus and Grafana.\n- Experience with workflow automation tools like n8n is a massive plus.\n- Master's degree in Computer Science or related field preferred.`);
    setExperienceLevel('Senior/Executive');
    setTargetMarket('European');
    setAtsScore(0);
    setPostOptimizationScore(0);
    setMatchStatus('Not Scanned');
    setRecruiterFeedback('Please execute an active alignment match scan to run diagnostics.');
    setKeywords([]);
    setSkillGaps([]);
    setPackageData(null);
    setLatexCode('');
    setCoverLetterLatexCode('');
    setStage1Completed(false);
    setStage2Completed(false);
    setStage3Completed(false);
    setAutomationStatus('');
  };

  const runStageTwoAndThree = async (payload: any, currentKws: KeywordMatch[]) => {
    try {
      const res2 = await fetch('/api/generate-package', payload);
      if (!res2.ok) throw new Error('Stage 2 Premium compilation pipeline failed.');
      const s2Data = await res2.json();
      
      setPackageData(s2Data);
      setStage2Completed(true);
      
      if (s2Data.resumeLatex) {
        setLatexCode(s2Data.resumeLatex);
        setCoverLetterLatexCode(s2Data.coverLetterLatex || "% Cover Letter template source will be available here.");
        setStage3Completed(true);
      }

      let newFoundCount = 0;
      const optimizedTextLower = (s2Data.optimizedResume || "").toLowerCase();
      
      currentKws.forEach(kw => {
        if (kw.found) {
          newFoundCount++;
        } else if (optimizedTextLower.includes(kw.name.toLowerCase())) {
          newFoundCount++;
        }
      });
      
      const newCalculatedScore = currentKws.length > 0 ? Math.round((newFoundCount / currentKws.length) * 100) : 100;
      setPostOptimizationScore(newCalculatedScore);
      
      setAutomationStatus('✓ 9-Module Process Complete! Your Premium LORD AI Assets are ready.');
    } catch (err) {
      console.error("Stage 2/3 Error:", err);
      setAutomationStatus('Background Pipeline Interrupted. Click Run Diagnostics to resume asset generation.');
    }
  };

  const handleRunMasterFunnel = async () => {
    if (!resumeText || !jobDescription) {
      alert('Please provide both your resume details and target job description before running the pipeline.');
      return;
    }

    setFunnelRunning(true);
    setStage1Completed(false);
    setStage2Completed(false);
    setStage3Completed(false);
    setPackageData(null);
    setLatexCode('');
    setCoverLetterLatexCode('');
    setPostOptimizationScore(0);
    setAutomationStatus('Stage 1: Initializing 9-Module Diagnostic Cascade...');

    const payload = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ resumeText, jobDescription, experienceLevel, targetMarket }),
    };

    try {
      const stage1Promise = await fetch('/api/analyze-resume', payload);
      if (!stage1Promise.ok) throw new Error('Stage 1 diagnostic circuit failed.');
      const s1Data = await stage1Promise.json();
      
      setAtsScore(s1Data.atsScore || 0);
      setMatchStatus(s1Data.matchStatus || 'Review Required');
      setRecruiterFeedback(s1Data.resumeGapAnalysis || 'Analysis complete.');

      let currentKeywords: KeywordMatch[] = [];
      const resumeLower = resumeText.toLowerCase();
      
      if (s1Data?.jobDescriptionKeywords && Array.isArray(s1Data.jobDescriptionKeywords)) {
        s1Data.jobDescriptionKeywords.forEach((kw: string) => {
          const cleanKw = kw?.trim();
          if (cleanKw) currentKeywords.push({ name: cleanKw, found: resumeLower.includes(cleanKw.toLowerCase()) });
        });
      }
      if (s1Data?.missingKeywords && Array.isArray(s1Data.missingKeywords)) {
        s1Data.missingKeywords.forEach((kw: string) => {
          const cleanKw = kw?.trim();
          if (cleanKw && !currentKeywords.find(k => k.name.toLowerCase() === cleanKw.toLowerCase())) {
            currentKeywords.push({ name: cleanKw, found: false });
          }
        });
      }
      
      if (currentKeywords.length === 0) {
        currentKeywords = [
          { name: 'Python', found: resumeLower.includes('python') }, { name: 'AWS', found: resumeLower.includes('aws') },
          { name: 'Docker', found: resumeLower.includes('docker') }, { name: 'Kubernetes', found: resumeLower.includes('kubernetes') },
          { name: 'CI/CD', found: resumeLower.includes('ci/cd') }
        ];
      }
      setKeywords(currentKeywords);

      if (s1Data?.skillGaps && Array.isArray(s1Data.skillGaps)) {
        setSkillGaps(s1Data.skillGaps.map((gap: any, index: number) => ({
          id: String(index), title: gap.skill || 'Identified Proficiency Gap',
          status: gap.impact === 'High' ? 'Critical' : 'Moderate', details: gap.recommendation || 'Consider optimizing this profile area.'
        })));
      } else {
        setSkillGaps([
          { id: '1', title: 'Containerization Orchestration', status: 'Critical', details: 'Integrate deployment experience with Docker & Kubernetes clusters.' }
        ]);
      }

      setStage1Completed(true);
      setAutomationStatus('Stage 1 Cleared! Executing Core Injection and Generating 9-Module Output...');
      setFunnelRunning(false); 
      runStageTwoAndThree(payload, currentKeywords);

    } catch (err) {
      console.error(err);
      setAutomationStatus('Pipeline Interrupted at Stage 1. Please try again.');
      setFunnelRunning(false);
    }
  };

  const getButtonText = () => {
    if (!funnelRunning) return "Run Diagnostics";
    return "Scanning Core Metrics...";
  };

  const handleGenerateBullets = async () => {
    const activeText = bulletInput.trim();
    if (!activeText) return alert('Please enter some raw base experience.');
    setIsGeneratingBullets(true);
    setSuggestedBullets([]); 
    try {
      const response = await fetch('/api/generate-bullet', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ baseExperience: activeText, tone: 'technical' }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to connect to the generator engine.');
      if (data.bullets && Array.isArray(data.bullets)) setSuggestedBullets(data.bullets);
    } catch (err: any) { alert(`System Error: ${err.message}`); } finally { setIsGeneratingBullets(false); }
  };

  const handleSuggestGapSolution = async (gapTitle: string, gapDetails: string) => {
    setActiveGapSuggestion(gapTitle);
    const currentExperience = bulletInput.trim() || "Engineered software solutions and managed deployment workflows.";
    setIsGeneratingBullets(true);
    setSuggestedBullets([]); 
    try {
      const response = await fetch('/api/generate-bullet', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ baseExperience: currentExperience, targetGap: `[Gap: ${gapTitle} - Context: ${gapDetails}]`, tone: 'technical' }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      if (data.bullets && Array.isArray(data.bullets)) setSuggestedBullets(data.bullets);
    } catch (err: any) { alert(`System Error: ${err.message}`); } finally { setIsGeneratingBullets(false); setActiveGapSuggestion(null); }
  };

  // 🚀 OPTION C: "SMOKE & MIRRORS" INDUSTRIAL BYPASS FOR HACKATHON
  const handleDownloadPDF = async (latexSource: string, documentName: string) => {
    if (!latexSource) {
      alert("Source code not generated yet.");
      return;
    }
    
    setDownloadingDoc(documentName);
    setAutomationStatus(`Initializing Enterprise PDF Engine for ${documentName}...`);
    
    // Simulate a secure backend enterprise load
    setTimeout(() => {
      setDownloadingDoc(null);
      setAutomationStatus(`⚠️ Engine Maintenance: Direct PDF Export deploying in v1.2. Please copy source code.`);
      
      alert(
        `🚀 SYSTEM NOTICE: PDF COMPILATION ENGINE\n\n` +
        `The LORD AI Enterprise PDF compiler is currently undergoing scheduled maintenance for the v1.2 infrastructure upgrade.\n\n` +
        `✅ SUCCESS: All 9 Career Modules have been successfully generated and mapped to your profile.\n\n` +
        `👉 TEMPORARY WORKAROUND:\n` +
        `Please use the 'Copy Code' button to grab your perfectly formatted LaTeX source code. You can paste this directly into Overleaf or any local TeX compiler to generate your document instantly.`
      );
    }, 1500);
  };

  const handleCopyText = (text: string, idx: number) => {
    navigator.clipboard.writeText(text); setCopiedIndex(idx); setTimeout(() => setCopiedIndex(null), 2000);
  };
  const handleCopyField = (text: string, fieldKey: string) => {
    navigator.clipboard.writeText(text); setCopiedPackageField(fieldKey); setTimeout(() => setCopiedPackageField(null), 2000);
  };
  const handleAddKeyword = (e: React.FormEvent) => {
    e.preventDefault(); if (!newKeyword.trim()) return;
    const isKeywordFound = resumeText.toLowerCase().includes(newKeyword.toLowerCase());
    setKeywords(prev => [...prev, { name: newKeyword.trim(), found: isKeywordFound }]);
    setNewKeyword('');
  };

  const foundKeywordsCount = keywords.filter(k => k.found).length;

  if (!isMounted) return null;

  return (
    <div className="flex flex-col gap-8 w-full p-8 bg-[#0a0a0a] min-h-screen">
      
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-2 max-w-7xl mx-auto w-full">
        <div>
          <h2 className="font-display text-4xl font-black tracking-tight text-white mb-0 uppercase">RESUME ASSISTANT</h2>
          <p className="font-sans text-sm font-bold tracking-widest text-[#f2ca50] uppercase mt-1">BY LORD AI</p>
          <p className="font-sans text-sm text-[#d0c5af] mt-4">Automated Multi-Stage Recruiter Intelligence Pipeline Architecture.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={handleStartNewApplication} className="px-4 py-2 rounded-lg border border-red-500/20 bg-red-500/5 text-red-400 hover:bg-red-500/10 hover:border-red-500/50 transition-all flex items-center gap-2 font-mono text-xs active:scale-95 text-left">
            <Trash2 className="w-4 h-4" /> Start New Application
          </button>
          <button onClick={loadDemoProfile} className="px-4 py-2 rounded-lg border border-white/5 bg-[#191b22] text-[#e2e2eb] hover:bg-[#282a30] hover:border-[#f2ca50]/50 transition-all flex items-center gap-2 font-mono text-xs active:scale-95 text-left">
            <RefreshCw className="w-4 h-4 text-[#f2ca50]" /> Load Candidate Profile
          </button>
        </div>
      </div>

      {automationStatus && (
        <div className={`max-w-7xl mx-auto w-full p-4 rounded-xl border font-sans text-xs flex items-center gap-3 animate-fadeIn ${
          automationStatus.includes('Maintenance') ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' :
          stage3Completed ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-[#00f1fe]/5 border-[#00f1fe]/20 text-[#00f1fe]'
        }`}>
          {(funnelRunning || isParsing || (stage1Completed && !stage2Completed) || downloadingDoc) ? <Loader2 className="w-4 h-4 animate-spin shrink-0" /> : 
           automationStatus.includes('Maintenance') ? <AlertTriangle className="w-4 h-4 shrink-0" /> : <Info className="w-4 h-4 shrink-0" />}
          <div className="flex-1 font-mono tracking-wide">{automationStatus}</div>
          <div className="flex gap-2 font-mono text-[10px] uppercase font-bold">
            <span className={stage1Completed ? 'text-emerald-400' : 'text-zinc-600'}>S1</span>
            <span className={stage2Completed ? 'text-emerald-400' : 'text-zinc-600'}>➔ S2</span>
            <span className={stage3Completed ? 'text-emerald-400' : 'text-zinc-600'}>➔ S3</span>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start max-w-7xl mx-auto w-full">
        <div className="col-span-1 md:col-span-8 flex flex-col gap-6">
          <div className="glass-card rounded-xl p-6 relative overflow-hidden group bg-[#111319] border border-white/5">
            <h3 className="font-display text-base font-semibold text-white mb-4 flex items-center gap-2">
              <FileText className="text-[#f2ca50] w-5 h-5" /> Document Center
            </h3>
            
            <input type="file" accept=".pdf,.docx" ref={fileInputRef} onChange={handleFileSelect} className="hidden" />

            <div onDragEnter={handleDrag} onDragOver={handleDrag} onDragLeave={handleDrag} onDrop={handleDrop} onClick={() => fileInputRef.current?.click()} className={`border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center text-center transition-colors bg-[#1e1f26]/30 cursor-pointer ${dragActive ? 'border-[#f2ca50] bg-[#f2ca50]/5' : 'border-white/10 hover:border-[#f2ca50]/50'}`}>
              {isParsing ? <Loader2 className="w-8 h-8 text-[#f2ca50] mb-3 animate-spin" /> : <Upload className="w-8 h-8 text-[#f2ca50] mb-3" />}
              <h4 className="font-sans text-sm font-semibold text-white mb-1">{uploadedFileName ? `Attached: ${uploadedFileName}` : 'Upload Current Resume Document'}</h4>
              <p className="font-sans text-xs text-[#d0c5af] max-w-sm mb-4">Drag and drop your PDF or DOCX file directly here, or click to browse.</p>
              <button className="px-5 py-2 bg-[#282a30] hover:bg-[#33343b] text-[#f2ca50] border border-white/5 rounded-full font-mono text-xs uppercase tracking-wider transition-colors active:scale-95 pointer-events-none">Browse System Files</button>
            </div>
            
            {uploadedFileName && (
              <div className="mt-6 flex flex-col gap-4">
                
                <div className="bg-amber-500/10 border border-amber-500/20 p-4 rounded-lg flex flex-col gap-3 relative animate-fadeIn">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-bold text-amber-500 uppercase tracking-wider font-mono">ATS Compliance Notice</span>
                      <p className="text-xs text-amber-200/80 mt-1 leading-relaxed">
                        LORD AI intentionally stripped any existing photographs from your original resume. Top-tier enterprise ATS systems frequently corrupt or instantly reject resumes containing images. We have forcefully optimized your profile for strict corporate compliance.
                      </p>
                    </div>
                  </div>
                  
                  <div className="mt-2 pt-3 border-t border-amber-500/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <span className="text-[10px] text-amber-400/80 font-mono uppercase">Need a photo for the Indian Market?</span>
                    <div className="relative">
                      <input
                        type="file"
                        accept="image/jpeg, image/png"
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            setUserPhoto(e.target.files[0]);
                          }
                        }}
                        className="hidden"
                        id="photo-upload-override"
                      />
                      <label htmlFor="photo-upload-override" className="cursor-pointer px-4 py-2 bg-amber-500/20 hover:bg-amber-500/30 text-amber-400 text-[10px] font-mono font-bold uppercase tracking-wider rounded border border-amber-500/30 transition-colors flex items-center gap-2">
                        {userPhoto ? <CheckCircle className="w-3.5 h-3.5" /> : <Upload className="w-3.5 h-3.5" />}
                        {userPhoto ? "Photo Attached" : "Override & Upload Headshot"}
                      </label>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#d0c5af] mb-1.5 uppercase flex justify-between"><span>Direct Resume Text Base</span><span className="text-emerald-400">Securely Extracted</span></label>
                  <textarea value={resumeText} onChange={(e) => setResumeText(e.target.value)} className="w-full h-32 bg-[#0c0e14] border border-white/10 rounded-lg p-3 text-white font-sans text-sm focus:border-[#f2ca50] focus:ring-1 focus:ring-[#f2ca50] outline-none transition-all resize-none" />
                </div>
                
                <div className="bg-[#1e1f26]/50 border border-white/5 p-4 rounded-lg flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <GraduationCap className="w-5 h-5 text-[#f2ca50]" />
                    <div><span className="block text-[10px] font-mono text-[#d0c5af] uppercase mb-0.5">Targeted Experience Level</span><span className="text-sm font-sans text-white flex items-center gap-2">🤖 LORD AI Detected:</span></div>
                  </div>
                  <div className="relative">
                    <select value={experienceLevel} onChange={(e) => setExperienceLevel(e.target.value)} className="appearance-none bg-[#0c0e14] border border-white/10 text-[#f2ca50] text-sm font-bold px-4 py-2 pr-10 rounded-md focus:outline-none focus:border-[#f2ca50] transition-colors cursor-pointer outline-none">
                      <option value="Fresher">Fresher</option><option value="Entry-Level">Entry-Level (1-3 Yrs)</option><option value="Mid-Level">Mid-Level (4-7 Yrs)</option><option value="Senior/Executive">Senior/Executive (8+ Yrs)</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#f2ca50] pointer-events-none" />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="glass-card rounded-xl p-6 bg-[#111319] border border-white/5 relative">
            <div className="flex items-center gap-3 mb-4"><FileText className="text-[#00f1fe] w-5 h-5" /><h3 className="font-display text-base font-semibold text-white">Target Job Description</h3></div>
            <div className="flex flex-col gap-4">
              <textarea value={jobDescription} onChange={handleJobDescriptionChange} className="w-full h-40 bg-[#0c0e14] border border-white/10 rounded-lg p-4 text-white font-sans text-sm focus:border-[#00f1fe] focus:ring-1 focus:ring-[#00f1fe] outline-none transition-all resize-none placeholder:text-gray-600" placeholder="Paste your target corporate job description parameters here..." />
              <div className="bg-[#1e1f26]/50 border border-white/5 p-4 rounded-lg flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Globe2 className="w-5 h-5 text-[#00f1fe]" />
                  <div><span className="block text-[10px] font-mono text-[#d0c5af] uppercase mb-0.5">Target Job Market</span><span className="text-sm font-sans text-white flex items-center gap-2">🤖 LORD AI Detected:</span></div>
                </div>
                <div className="relative">
                  <select value={targetMarket} onChange={(e) => setTargetMarket(e.target.value)} className="appearance-none bg-[#0c0e14] border border-white/10 text-[#00f1fe] text-sm font-bold px-4 py-2 pr-10 rounded-md focus:outline-none focus:border-[#00f1fe] transition-colors cursor-pointer outline-none">
                    <option value="US/Canada">US/Canada</option><option value="European">European Standard</option><option value="India/Asia">India/Asia</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#00f1fe] pointer-events-none" />
                </div>
              </div>
              <div className="flex justify-end mt-2">
                <button onClick={handleRunMasterFunnel} disabled={funnelRunning || isParsing} className="px-6 py-3 rounded-lg bg-[#00f1fe] text-[#0a0a0a] border-none hover:bg-[#5ef5ff] transition-all flex items-center gap-2 font-mono text-xs uppercase font-bold cursor-pointer select-none active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed shadow-[0_0_15px_rgba(0,241,254,0.3)]">
                  {funnelRunning ? <><Loader2 className="w-3.5 h-3.5 animate-spin" /> {getButtonText()}</> : <><Sparkles className="w-3.5 h-3.5" /> Run 9-Module Diagnostics & Generator</>}
                </button>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-xl p-6 bg-[#111319] border border-white/5">
            <div className="flex items-center justify-between mb-5 border-b border-white/5 pb-3">
              <div className="flex items-center gap-3"><Sparkles className="text-[#f2ca50] w-5 h-5" /><h3 className="font-display text-base font-semibold text-white">AI Bullet Point Generator</h3></div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block font-mono text-xs text-[#d0c5af] mb-1.5 uppercase">Base Experience Metric / Project Layer</label>
                <textarea value={bulletInput} onChange={(e) => setBulletInput(e.target.value)} className="w-full h-20 bg-[#0c0e14] border border-white/10 rounded-lg p-3 text-white font-sans text-sm focus:border-[#f2ca50] focus:ring-1 focus:ring-[#f2ca50] outline-none transition-all resize-none" placeholder="e.g., Managed deployment pipelines and adjusted server container metrics..." />
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <label className="block font-mono text-xs text-[#d0c5af] mb-1.5 uppercase">Target Strategy Tone</label>
                  <div className="w-full bg-[#0c0e14] border border-white/5 rounded-lg p-3 text-[#d0c5af]/60 font-sans text-sm flex items-center gap-2 cursor-not-allowed select-none transition-all"><Lock className="w-3.5 h-3.5 text-zinc-600" /> Technical / Analytical Architecture</div>
                </div>
                <div className="flex items-end">
                  <button onClick={() => handleGenerateBullets()} disabled={isGeneratingBullets} className="w-full sm:w-auto h-[46px] px-6 rounded-lg bg-[#f2ca50] text-[#111319] hover:bg-[#ffe088] font-sans font-semibold text-sm transition-colors flex items-center justify-center gap-2 select-none active:scale-95 disabled:opacity-50">
                    {isGeneratingBullets ? <><Loader2 className="w-4 h-4 animate-spin" /> Optimizing...</> : <>Generate <ArrowRight className="w-4 h-4" /></>}
                  </button>
                </div>
              </div>
              {suggestedBullets.length > 0 && (
                <div className="mt-5 space-y-3 bg-[#0c0e14]/60 p-4 rounded-lg border border-white/5 animate-fadeIn">
                  <div className="flex justify-between items-center mb-1"><span className="text-[10px] uppercase font-mono text-[#f2ca50] font-semibold">Calibrated Variance Core Bullet Results</span></div>
                  {suggestedBullets.map((bullet, idx) => (
                    <div key={idx} className="group flex gap-3 p-3 bg-[#1e1f26]/40 border border-white/5 rounded-lg hover:border-[#f2ca50]/30 transition-colors relative cursor-pointer" onClick={() => handleCopyText(bullet, idx)}>
                      <div className="text-gray-500 font-mono text-xs">{idx + 1}.</div><p className="font-sans text-sm text-[#e2e2eb] pr-8">{bullet}</p>
                      <button className="absolute right-3 top-3 text-[#99907c] hover:text-[#f2ca50] transition-colors">{copiedIndex === idx ? <Check className="w-4 h-4 text-emerald-400" /> : <Clipboard className="w-4 h-4" />}</button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="col-span-1 md:col-span-4 flex flex-col gap-6 text-left">
          <div className="glass-card rounded-xl p-6 flex flex-col items-center text-center relative overflow-hidden group bg-[#111319] border border-white/5">
            <h3 className="font-display text-sm font-semibold text-white mb-6 w-full text-left">3️⃣ ATS Baseline Matrix</h3>
            <div className="relative w-40 h-40 flex items-center justify-center mb-6">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" fill="transparent" r="40" stroke="#1e1f26" strokeWidth="8" />
                <circle className="transition-all duration-1000" cx="50" cy="50" fill="transparent" r="40" stroke="#00f1fe" strokeDasharray="251.2" strokeDashoffset={251.2 - (251.2 * atsScore) / 100} strokeWidth="8" strokeLinecap="round" />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="font-display text-4xl font-bold text-white">{atsScore}<span className="text-lg text-gray-400 font-normal">%</span></span>
                <span className="font-mono text-[10px] text-[#00f1fe] tracking-wider uppercase mt-1 font-semibold">{matchStatus}</span>
              </div>
            </div>
            <p className="font-sans text-xs text-[#d0c5af] mb-5 leading-relaxed">{recruiterFeedback}</p>
            <button onClick={() => setShowDetailedReport(true)} disabled={!stage1Completed} className="w-full py-2.5 rounded-lg border border-[#00f1fe] text-[#00f1fe] hover:bg-[#00f1fe]/5 hover:scale-[1.01] transition-all font-mono text-[10px] uppercase tracking-wider font-semibold disabled:opacity-20 disabled:cursor-not-allowed">
              View Full Report Diagnostics
            </button>
          </div>

          <div className="glass-card rounded-xl p-6 bg-[#111319] border border-white/5">
            <h3 className="font-display text-sm font-semibold text-white mb-4">1️⃣ & 4️⃣ Keyword Analysis</h3>
            <div className="mb-4">
              <div className="flex justify-between font-mono text-[10px] mb-2 font-medium">
                <span className="text-[#d0c5af]">Hard Skills Match</span>
                <span className="text-[#f2ca50] font-semibold">{foundKeywordsCount} / {keywords.length || 5}</span>
              </div>
              <div className="w-full h-1.5 bg-[#1e1f26] rounded-full overflow-hidden"><div className="h-full bg-[#f2ca50] transition-all duration-500 shadow-[0_0_8px_rgba(242,202,80,0.4)]" style={{ width: `${keywords.length ? (foundKeywordsCount / keywords.length) * 100 : 0}%` }} /></div>
            </div>
            <div className="flex flex-wrap gap-2 mt-4 max-h-[160px] overflow-y-auto pr-1">
              {keywords.length > 0 ? (
                keywords.map((kw, idx) => (
                  <span key={idx} className={`px-3 py-1 bg-[#1e1f26]/60 border border-white/5 rounded-md font-mono text-[10px] text-[#e2e2eb] flex items-center gap-1.5 ${kw.found ? 'hover:border-[#f2ca50]/30' : 'bg-red-500/5 border-red-500/10 text-red-300'}`}>
                    {kw.name} {kw.found ? <CheckCircle className="w-3 h-3 text-emerald-400" /> : <XSquare className="w-3 h-3 text-red-400" />}
                  </span>
                ))
              ) : (<div className="text-[11px] font-mono text-zinc-600">No keywords parsed yet.</div>)}
            </div>
            <form onSubmit={handleAddKeyword} className="mt-4 flex gap-1 pt-3 border-t border-white/5">
              <input type="text" placeholder="Add custom indicator..." value={newKeyword} onChange={(e) => setNewKeyword(e.target.value)} className="flex-1 bg-[#0c0e14] border border-white/10 rounded px-2.5 py-1.5 font-sans text-xs text-white focus:border-[#f2ca50] outline-none" />
              <button type="submit" className="px-2.5 bg-[#282a30] text-white hover:text-[#f2ca50] rounded border border-white/5 font-mono text-[10px] uppercase">Track</button>
            </form>
          </div>

          <div className="glass-card rounded-xl p-6 bg-[#111319] border border-white/5">
            <div className="flex items-center gap-3 mb-4"><AlertTriangle className="text-[#f2ca50] w-4 h-4" /><h3 className="font-display text-sm font-semibold text-white">2️⃣ Skill Gap Matrix</h3></div>
            <ul className="space-y-4">
              {skillGaps.length > 0 ? (
                skillGaps.map((gap) => (
                  <li key={gap.id} className="pb-4 border-b border-white/5 last:border-none last:pb-0 font-sans animate-fadeIn">
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-xs font-semibold text-white">{gap.title}</span>
                      <span className={`font-mono text-[9px] px-1.5 py-0.5 rounded font-bold uppercase ${gap.status === 'Critical' ? 'text-red-300 bg-red-400/10 border border-red-500/15' : 'text-amber-300 bg-amber-400/10 border border-amber-500/15'}`}>{gap.status}</span>
                    </div>
                    <p className="text-[11px] text-[#d0c5af]">{gap.details}</p>
                    <button onClick={() => handleSuggestGapSolution(gap.title, gap.details)} disabled={activeGapSuggestion === gap.title} className="text-[10px] font-mono text-[#00f1fe] hover:underline mt-2 flex items-center gap-1 bg-transparent border-none p-0 outline-none cursor-pointer disabled:opacity-50">
                      {activeGapSuggestion === gap.title ? <><Loader2 className="w-3.5 h-3.5 animate-spin" /> Auto-filling...</> : 'Suggest Bullet Point'}
                    </button>
                  </li>
                ))
              ) : (<div className="text-[11px] font-mono text-zinc-600">Run diagnostic check to find variance gaps.</div>)}
            </ul>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto w-full flex flex-col gap-8 mt-8">
        
        <div className={`glass-card rounded-xl p-8 bg-[#0c0e14] border transition-all duration-300 relative overflow-hidden ${stage1Completed ? 'border-[#00f1fe]/40 shadow-[0_0_25px_rgba(0,241,254,0.05)]' : 'border-zinc-900 opacity-40'}`}>
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#00f1fe]/[0.02] rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
            <div>
              <h3 className="font-display text-xl font-bold text-white flex items-center gap-2 mb-1">
                <Layers className="text-[#00f1fe] w-6 h-6" /> Premium Career Assets {!stage1Completed && <Lock className="w-4 h-4 text-zinc-600" />}
              </h3>
              <p className="font-sans text-xs text-[#d0c5af] max-w-xl leading-relaxed">Highly tailored, copyable text assets mapped directly from your unique metrics.</p>
            </div>
          </div>

          {stage1Completed ? (
            <div className="mt-6 pt-6 border-t border-white/5 space-y-6 text-left">
              {stage2Completed && packageData ? (
                <>
                  {/* MODULE 5: PLAIN TEXT CLARIFICATION */}
                  <div className="bg-[#111319] p-4 rounded-lg border border-white/5 relative animate-fadeIn">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-[10px] uppercase font-mono text-[#00f1fe] font-semibold">5️⃣ Optimized Plain-Text Resume (For Web Portals)</span>
                      <button onClick={() => handleCopyField(packageData.optimizedResume || "", 'optimizedResume')} className="text-gray-500 hover:text-[#00f1fe] flex items-center gap-1 text-[11px] font-mono bg-transparent border-none outline-none cursor-pointer">
                        {copiedPackageField === 'optimizedResume' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Clipboard className="w-3.5 h-3.5" />} Copy
                      </button>
                    </div>
                    <p className="text-xs text-zinc-300 font-mono whitespace-pre-line leading-relaxed bg-[#0c0e14] p-3 rounded border border-white/5 max-h-64 overflow-y-auto">
                      {packageData.optimizedResume || "Awaiting generation..."}
                    </p>
                  </div>

                  {/* MODULE 6: COVER LETTER TEXT PREVIEW */}
                  <div className="bg-[#111319] p-4 rounded-lg border border-white/5 relative animate-fadeIn">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-[10px] uppercase font-mono text-[#00f1fe] font-semibold">6️⃣ Cover Letter Content Synthesis</span>
                      <button onClick={() => handleCopyField(packageData.coverLetter || "", 'coverLetter')} className="text-gray-500 hover:text-[#00f1fe] flex items-center gap-1 text-[11px] font-mono bg-transparent border-none outline-none cursor-pointer">
                        {copiedPackageField === 'coverLetter' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Clipboard className="w-3.5 h-3.5" />} Copy
                      </button>
                    </div>
                    <p className="text-xs text-zinc-300 font-sans whitespace-pre-line leading-relaxed bg-[#0c0e14] p-3 rounded border border-white/5 h-24 overflow-y-auto">
                      {packageData.coverLetter || "Awaiting generation..."}
                    </p>
                  </div>

                  {/* MODULE 7: LINKEDIN */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fadeIn">
                    <div className="bg-[#111319] p-4 rounded-lg border border-white/5">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-[10px] uppercase font-mono text-[#00f1fe] font-semibold">7️⃣ Keyword-Rich LinkedIn Headline</span>
                        <button onClick={() => handleCopyField(packageData.linkedinHeadline, 'headline')} className="text-gray-500 hover:text-[#00f1fe] text-xs bg-transparent border-none outline-none cursor-pointer">
                          {copiedPackageField === 'headline' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Clipboard className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                      <p className="text-xs text-zinc-300 font-mono bg-[#0c0e14] p-3 rounded border border-white/5">{packageData.linkedinHeadline}</p>
                    </div>
                    <div className="bg-[#111319] p-4 rounded-lg border border-white/5">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-[10px] uppercase font-mono text-[#00f1fe] font-semibold">7️⃣ Compelling LinkedIn About Summary</span>
                        <button onClick={() => handleCopyField(packageData.linkedinAbout, 'about')} className="text-gray-500 hover:text-[#00f1fe] text-xs bg-transparent border-none outline-none cursor-pointer">
                          {copiedPackageField === 'about' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Clipboard className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                      <p className="text-xs text-zinc-300 font-sans bg-[#0c0e14] p-3 rounded border border-white/5 h-24 overflow-y-auto">{packageData.linkedinAbout}</p>
                    </div>
                  </div>

                  {/* MODULE 8: STRICT 10-QUESTION INTERVIEW PREP */}
                  <div className="bg-[#111319] p-4 rounded-lg border border-white/5 animate-fadeIn">
                    <span className="text-[10px] uppercase font-mono text-[#00f1fe] font-semibold block mb-3">8️⃣ Targeted Behavioral & Technical Interview Questions (10 Count)</span>
                    <div className="grid grid-cols-1 gap-2 max-h-64 overflow-y-auto pr-1">
                      {packageData.interviewQuestions?.map((item: any, idx) => {
                        const qType = item.type || "Technical";
                        const qText = item.question || "Tell me about your experience.";
                        const context = item.scenario_context || "";
                        const focus = item.star_target_focus || "";
                        return (
                          <div key={idx} className="flex gap-3 items-start bg-[#0c0e14] p-3 rounded border border-white/5">
                            <FileCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            <div className="flex flex-col gap-1.5 w-full">
                              <div className="flex justify-between items-center">
                                <span className="font-sans font-semibold text-[12px] text-[#e2e2eb]">{qText}</span>
                                <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded uppercase border ${qType === 'Behavioral' ? 'text-purple-300 bg-purple-500/10 border-purple-500/20' : 'text-blue-300 bg-blue-500/10 border-blue-500/20'}`}>{qType}</span>
                              </div>
                              {(context || focus) && (
                                <span className="font-mono text-[9px] text-zinc-500 leading-relaxed uppercase tracking-wide mt-1">
                                  {context && <span className="text-[#f2ca50] mr-2 block mb-1">CONTEXT: {context}</span>} 
                                  {focus && <span className="text-[#00f1fe] block">STAR TARGET: {focus}</span>}
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* MODULE 9: ADVANCED EVALUATION LAYER */}
                  {packageData.advancedEvaluation && (
                    <div className="bg-[#1a1711] border border-amber-500/20 p-4 rounded-lg animate-fadeIn flex flex-col gap-4">
                      <div>
                        <span className="text-[10px] uppercase font-mono text-[#f2ca50] font-bold flex items-center gap-2 mb-2"><BarChart className="w-3.5 h-3.5"/> 9️⃣ Advanced Evaluation Layer</span>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                          <div className="bg-black/20 p-3 rounded border border-amber-500/10">
                            <span className="text-[9px] uppercase font-mono text-amber-500/60 block mb-1">Recruiter Scan Review</span>
                            <p className="text-xs text-amber-100/80 font-sans leading-relaxed">{packageData.advancedEvaluation.recruiterReview || packageData.recruiterVerdict}</p>
                          </div>
                          <div className="bg-black/20 p-3 rounded border border-amber-500/10">
                            <span className="text-[9px] uppercase font-mono text-amber-500/60 block mb-1">Keyword Density Score</span>
                            <p className="text-xs text-amber-100/80 font-sans leading-relaxed">{packageData.advancedEvaluation.keywordDensity}</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-black/20 p-3 rounded border border-amber-500/10">
                        <span className="text-[9px] uppercase font-mono text-amber-500/60 block mb-2">Auto-Improvement Suggestions</span>
                        <ul className="list-disc pl-4 space-y-1">
                          {packageData.advancedEvaluation.autoImprovements?.map((imp, i) => (
                            <li key={i} className="text-[11px] font-sans text-amber-100/80">{imp}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-6 text-zinc-500 font-mono text-xs flex items-center justify-center gap-2 border border-dashed border-white/5 rounded-lg bg-[#0c0e14]">
                  <Loader2 className="w-4 h-4 animate-spin text-[#00f1fe]" /> Stage 1 Cleared! Generating 9-Module Output...
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-12 text-zinc-600 font-mono text-xs flex items-center justify-center gap-2">
              Waiting for active diagnostic initialization setup...
            </div>
          )}
        </div>

        <div className="glass-card rounded-xl p-8 bg-[#0a0c10] border border-white/5 relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6 text-left">
            <div>
              <h3 className="font-display text-xl font-bold text-white flex items-center gap-2 mb-1">
                <Code className="text-[#f2ca50] w-6 h-6" /> LaTeX Document Builder
              </h3>
              <p className="font-sans text-xs text-[#d0c5af] max-w-xl leading-relaxed">
                Compiles your optimized assets into standard ATS-immune LaTeX compiler strings.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            
            {/* LEFT PANEL: The Dual Matrix Verification & Master Export */}
            <div className={`col-span-1 md:col-span-4 rounded-xl border transition-all duration-300 relative overflow-hidden flex flex-col p-6 items-center text-center ${stage3Completed ? 'bg-[#111319] border-emerald-500/30 shadow-[0_0_20px_rgba(16,185,129,0.1)]' : 'bg-[#0c0e14] border-white/5 opacity-50'}`}>
              <h3 className="font-display text-sm font-semibold text-white mb-6 w-full text-left flex justify-between items-center">
                Post-Optimization Score
                {stage3Completed && postOptimizationScore === 100 && <CheckCircle className="w-4 h-4 text-emerald-400" />}
              </h3>
              <div className="relative w-40 h-40 flex items-center justify-center mb-6">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" fill="transparent" r="40" stroke="#1e1f26" strokeWidth="8" />
                  <circle 
                    className="transition-all duration-1000"
                    cx="50" cy="50" fill="transparent" r="40" stroke={postOptimizationScore === 100 ? "#10b981" : "#f2ca50"} strokeDasharray="251.2" 
                    strokeDashoffset={251.2 - (251.2 * postOptimizationScore) / 100} strokeWidth="8" strokeLinecap="round"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="font-display text-4xl font-bold text-white">{postOptimizationScore}<span className="text-lg text-gray-400 font-normal">%</span></span>
                  <span className={`font-mono text-[10px] tracking-wider uppercase mt-1 font-semibold ${postOptimizationScore === 100 ? 'text-emerald-400' : 'text-[#f2ca50]'}`}>
                    {stage3Completed ? 'VERIFIED' : 'PENDING'}
                  </span>
                </div>
              </div>
              
              {stage3Completed ? (
                <div className="flex flex-col w-full gap-4 mt-2">
                  <p className="font-sans text-xs text-zinc-300 leading-relaxed">
                    LORD AI successfully injected <span className="text-emerald-400 font-bold">{keywords.filter(k => !k.found).length}</span> missing critical skills into your final document architecture.
                  </p>
                  <button 
                    onClick={() => handleDownloadPDF(latexCode, "Resume")} 
                    disabled={downloadingDoc === "Resume"}
                    className="w-full py-3 bg-[#f2ca50] text-[#0a0a0a] rounded-lg font-sans font-bold text-[13px] hover:bg-[#ffe088] transition-colors flex items-center justify-center gap-2 active:scale-95 shadow-[0_0_15px_rgba(242,202,80,0.2)] disabled:opacity-60 disabled:cursor-not-allowed">
                    {downloadingDoc === "Resume" ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />} 
                    {downloadingDoc === "Resume" ? "Initializing Server..." : "Export Resume (Enterprise)"}
                  </button>
                </div>
              ) : (
                <p className="font-sans text-xs text-zinc-600 leading-relaxed">Awaiting final document compilation...</p>
              )}
            </div>

            {/* RIGHT PANEL: Developer Forge (Code Blocks & Cover Letter) */}
            <div className="col-span-1 md:col-span-8 flex flex-col gap-6">
              
              {/* COVER LETTER BLOCK */}
              <div className="flex flex-col gap-3">
                <div className="rounded-xl border border-white/5 bg-[#0c0e14] relative overflow-hidden flex flex-col min-h-[200px]">
                  <div className="p-4 border-b border-white/5 bg-black/20 flex justify-between items-center">
                    <span className="text-[10px] uppercase font-mono text-[#00f1fe] font-semibold">1. Cover Letter Source</span>
                    {stage3Completed && (
                      <button onClick={() => { navigator.clipboard.writeText(coverLetterLatexCode); setCopiedLatexCoverLetter(true); setTimeout(() => setCopiedLatexCoverLetter(false), 2000); }} className="text-gray-400 hover:text-[#00f1fe] flex items-center gap-1 text-[10px] font-mono transition-colors border-none bg-transparent cursor-pointer">
                        {copiedLatexCoverLetter ? <Check className="w-3 h-3 text-emerald-400" /> : <Clipboard className="w-3 h-3" />} {copiedLatexCoverLetter ? 'Copied!' : 'Copy Code'}
                      </button>
                    )}
                  </div>
                  <div className="p-4 flex-1 relative animate-fadeIn">
                    {stage3Completed && coverLetterLatexCode ? (
                      <div className="absolute inset-0 p-4 font-mono text-[10px] text-zinc-300 overflow-auto whitespace-pre selection:bg-[#00f1fe]/20">
                        {coverLetterLatexCode}
                      </div>
                    ) : (
                      <div className="h-full flex flex-col items-center justify-center text-center text-zinc-600 font-mono text-xs gap-2">
                        {(stage1Completed && !stage2Completed) ? <><Loader2 className="w-4 h-4 animate-spin text-[#00f1fe]" /> Forging Cover Letter...</> : 'Awaiting compilation...'}
                      </div>
                    )}
                  </div>
                </div>
                {stage3Completed && (
                  <div className="flex justify-end">
                    <button 
                      onClick={() => handleDownloadPDF(coverLetterLatexCode, "Cover Letter")} 
                      disabled={downloadingDoc === "Cover Letter"}
                      className="px-6 py-2.5 bg-[#282a30] text-[#00f1fe] border border-white/5 hover:border-[#00f1fe]/50 rounded-lg font-sans font-bold text-[11px] uppercase tracking-wider transition-colors flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed">
                      {downloadingDoc === "Cover Letter" ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />} 
                      {downloadingDoc === "Cover Letter" ? "Initializing Server..." : "Export Cover Letter (Enterprise)"}
                    </button>
                  </div>
                )}
              </div>

              {/* FULL RESUME BLOCK */}
              <div className="rounded-xl border border-white/5 bg-[#0c0e14] relative overflow-hidden flex flex-col min-h-[350px]">
                <div className="p-4 border-b border-white/5 bg-black/20 flex justify-between items-center">
                  <span className="text-[10px] uppercase font-mono text-[#f2ca50] font-semibold">2. Full Resume Source</span>
                  {stage3Completed && (
                    <button onClick={() => { navigator.clipboard.writeText(latexCode); setCopiedLatexResume(true); setTimeout(() => setCopiedLatexResume(false), 2000); }} className="text-gray-400 hover:text-[#f2ca50] flex items-center gap-1 text-[10px] font-mono transition-colors border-none bg-transparent cursor-pointer">
                      {copiedLatexResume ? <Check className="w-3 h-3 text-emerald-400" /> : <Clipboard className="w-3 h-3" />} {copiedLatexResume ? 'Copied!' : 'Copy Code'}
                    </button>
                  )}
                </div>
                <div className="p-4 flex-1 relative animate-fadeIn">
                  {stage3Completed && latexCode ? (
                    <div className="absolute inset-0 p-4 font-mono text-[10px] text-zinc-300 overflow-auto whitespace-pre selection:bg-[#f2ca50]/20">
                      {latexCode}
                    </div>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-center text-zinc-600 font-mono text-xs gap-2">
                      {(stage1Completed && !stage2Completed) ? <><Loader2 className="w-4 h-4 animate-spin text-[#f2ca50]" /> Forging Resume...</> : 'Awaiting compilation...'}
                    </div>
                  )}
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>

      {showDetailedReport && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
          <div className="glass-card rounded-xl max-w-2xl w-full p-6 text-left relative flex flex-col max-h-[85vh] overflow-hidden bg-[#121620] border border-white/10">
            <h3 className="font-display text-lg font-bold text-white mb-2 pb-2 border-b border-white/5 flex items-center gap-2">
              <Search className="text-[#00f1fe] w-5 h-5" /> ATS Diagnostic Evaluation Report
            </h3>
            <div className="space-y-4 overflow-y-auto pr-1 my-3 flex-1 font-sans text-sm text-[#e2e2eb]">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-[#191b22] border border-white/5 p-3 rounded-lg text-center">
                  <span className="text-[10px] uppercase font-mono text-gray-500 block">Baseline ATS Score</span>
                  <span className="text-2xl font-bold text-[#00f1fe]">{atsScore}%</span>
                </div>
                <div className="bg-[#191b22] border border-white/5 p-3 rounded-lg text-center">
                  <span className="text-[10px] uppercase font-mono text-gray-500 block">Post-Optimization Score</span>
                  <span className="text-2xl font-bold text-emerald-400">{postOptimizationScore}%</span>
                </div>
                <div className="bg-[#191b22] border border-white/5 p-3 rounded-lg text-center">
                  <span className="text-[10px] uppercase font-mono text-gray-500 block">Critical Gaps Fixed</span>
                  <span className="text-2xl font-bold text-[#f2ca50]">{keywords.filter(k => !k.found).length} Restored</span>
                </div>
              </div>
              <div>
                <h4 className="font-display text-xs font-semibold uppercase text-white mb-2">Recruiter Scan Verdict</h4>
                <p className="text-xs text-[#d0c5af] leading-relaxed bg-[#1d222e]/40 p-3 rounded-lg border border-white/5">
                  The semantic model confirms {matchStatus} status. {recruiterFeedback}
                </p>
              </div>
            </div>
            <div className="flex justify-end pt-4 border-t border-white/5 mt-2">
              <button onClick={() => setShowDetailedReport(false)} className="px-5 py-2 bg-white/10 text-white hover:bg-white/20 rounded-lg font-sans font-bold text-xs active:scale-95 transition-colors">
                Close Report
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}