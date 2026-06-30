"use client";

import React, { useState } from 'react';
import { 
  Upload, 
  HelpCircle, 
  Sparkles, 
  Edit, 
  Brain, 
  ChevronDown,
  ChevronUp,
  Loader2,
  GraduationCap,
  Landmark,
  Compass,
  CheckCircle,
  PlayCircle,
  ArrowRight,
  BookOpen
} from 'lucide-react';

interface VivaQuestion {
  id: string;
  question: string;
  answerText: string;
  category: string;
}

export default function StudentAssistant() {
  const [docFileText, setDocFileText] = useState<string>('');
  const [uploadedDocName, setUploadedDocName] = useState<string | null>(null);
  const [docSummaryOutput, setDocSummaryOutput] = useState<string>('');
  const [isProcessingDoc, setIsProcessingDoc] = useState<boolean>(false);

  const [vivaTopic, setVivaTopic] = useState<string>('Advanced Data Structures');
  const [vivaQuestions, setVivaQuestions] = useState<VivaQuestion[]>([
    {
      id: 'v1',
      question: 'What are the core trade-offs between a Red-Black Tree and an AVL Tree?',
      answerText: 'AVL trees provide more rigid balancing, ensuring strictly O(log N) searches with quicker retrieval speeds, but require more frequent rotations. Red-Black trees feature weaker balancing but faster insertion times.',
      category: 'Advanced Data Structures'
    }
  ]);
  const [revealedVivaId, setRevealedVivaId] = useState<string | null>(null);
  const [isGeneratingViva, setIsGeneratingViva] = useState<boolean>(false);

  const [rawLectureNotes, setRawLectureNotes] = useState<string>('');
  const [summarizedNotesResult, setSummarizedNotesResult] = useState<string>('');
  const [isSummarizingNotes, setIsSummarizingNotes] = useState<boolean>(false);

  const [customConceptQuery, setCustomConceptQuery] = useState<string>('');
  const [activeConceptDetail, setActiveConceptDetail] = useState<{
    concept: string;
    explanation: string;
    simpleExplanation: string;
    department: string;
  } | null>(null);
  const [isSimplifyingConcept, setIsSimplifyingConcept] = useState<boolean>(false);

  // New State for Competitive Exams
  const [activeExamTrack, setActiveExamTrack] = useState<'GATE' | 'UPSC' | 'MPSC'>('GATE');

  const standardConcepts = [
    { title: 'Quantum Entanglement', dept: 'Physics' },
    { title: 'Neural Networks', dept: 'CS' },
    { title: 'Keynesian Economics', dept: 'Econ' }
  ];

  const loadSampleDocument = () => {
    setUploadedDocName('Attention_Is_All_You_Need.pdf');
    setDocFileText(`The dominant sequence transduction models are based on complex recurrent or convolutional neural networks. We propose a new simple network architecture, the Transformer...`);
  };

  const handleProcessDocument = async () => {
    if (!docFileText) return;
    setIsProcessingDoc(true);
    setTimeout(() => {
      setDocSummaryOutput("🔑 Core Takeaways:\n\n1. The Transformer model replaces complex networks with simple attention mechanisms.\n2. Architecture allows for highly parallelizable training.\n3. Significantly reduces training time while achieving superior quality.");
      setIsProcessingDoc(false);
    }, 2500);
  };

  const handleSelectConcept = async (conceptTitle: string) => {
    setIsSimplifyingConcept(true);
    setActiveConceptDetail(null);
    setTimeout(() => {
      setActiveConceptDetail({
        concept: conceptTitle,
        explanation: `Formal definition of ${conceptTitle} involves complex theoretical frameworks used in advanced academic studies to model multi-dimensional variables.`,
        simpleExplanation: `Imagine you have a magic string connecting two objects. Whatever happens to one object instantly happens to the other! It's like having a twin who feels exactly what you feel instantly.`,
        department: 'Academic'
      });
      setIsSimplifyingConcept(false);
    }, 1500);
  };

  const handleCustomConceptSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customConceptQuery.trim()) return;
    handleSelectConcept(customConceptQuery.trim());
  };

  const handleGenerateViva = async () => {
    if (!vivaTopic.trim()) return;
    setIsGeneratingViva(true);
    setRevealedVivaId(null);
    setTimeout(() => {
      setVivaQuestions([
        {
          id: `v_new_1`,
          question: `What are the primary governing principles of ${vivaTopic}?`,
          answerText: `The primary principles involve structural optimization, continuous iteration, and applying foundational laws to practical applications.`,
          category: vivaTopic
        }
      ]);
      setIsGeneratingViva(false);
    }, 2000);
  };

  const handleSummarizeNotes = async () => {
    if (!rawLectureNotes.trim()) return;
    setIsSummarizingNotes(true);
    setTimeout(() => {
      setSummarizedNotesResult("📚 Structured Syllabus Guide:\n\n• Topic 1: Core concepts defined and established.\n• Topic 2: Historical context and theoretical evolution.\n• Topic 3: Practical implementation and future applications.");
      setIsSummarizingNotes(false);
    }, 2000);
  };

  const toggleRevealAnswer = (id: string) => {
    setRevealedVivaId(revealedVivaId === id ? null : id);
  };

  return (
    <div className="flex flex-col gap-8 w-full p-8 bg-[#0a0a0a] min-h-screen">
      
      {/* Strict Branding Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-2 max-w-7xl mx-auto w-full">
        <div>
          <h2 className="font-display text-4xl font-black tracking-tight text-white mb-0 uppercase">STUDENT ASSISTANT</h2>
          <p className="font-sans text-sm font-bold tracking-widest text-[#f2ca50] uppercase mt-1">LORD AI</p>
          <p className="font-sans text-sm text-[#d0c5af] max-w-2xl mt-4 leading-relaxed">
            Your intelligent academic companion. Upload study materials, prepare for university vivas, or engage the dedicated competitive examination engine.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start max-w-7xl mx-auto w-full">
        
        {/* Document Intelligence Card */}
        <div className="glass-card bg-[#111319] border border-white/5 rounded-xl lg:col-span-8 p-6 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-transparent via-[#f2ca50] to-transparent opacity-60"></div>
          
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="font-display text-base font-semibold text-white flex items-center gap-2">
                <Brain className="text-[#f2ca50] w-5 h-5" />
                Document Intelligence
              </h3>
              <p className="text-xs text-[#d0c5af] mt-0.5">Extract core takeaways and summaries from heavy PDFs.</p>
            </div>
            {!uploadedDocName && (
              <button onClick={loadSampleDocument} className="font-mono text-[9px] bg-[#fbbf24]/10 hover:bg-[#fbbf24]/20 text-[#f2ca50] border border-[#fbbf24]/20 px-2.5 py-1.5 rounded transition-colors">
                Load Sample PDF
              </button>
            )}
          </div>

          <div onClick={uploadedDocName ? undefined : loadSampleDocument} className="border-2 border-dashed border-white/10 rounded-lg p-8 flex flex-col items-center justify-center text-center hover:border-[#f2ca50]/50 transition-colors bg-[#191b22]/45 cursor-pointer">
            <Upload className="w-8 h-8 text-[#d0c5af] mb-2.5" />
            <p className="font-sans text-sm text-white mb-1">{uploadedDocName ? `Loaded: ${uploadedDocName}` : 'Drag & Drop academic PDFs here'}</p>
            {!uploadedDocName && <button className="mt-4 px-5 py-1.5 bg-[#282a30] hover:bg-[#33343b] text-[#f2ca50] rounded-full font-mono text-[10px] uppercase border border-white/5">Browse Files</button>}
          </div>

          {uploadedDocName && (
            <div className="mt-4 space-y-3">
              <div className="flex justify-end gap-3 mt-4">
                <button onClick={() => { setUploadedDocName(null); setDocSummaryOutput(''); }} className="px-4 py-1.5 text-xs text-gray-400 hover:text-white">Reset</button>
                <button onClick={handleProcessDocument} disabled={isProcessingDoc} className="px-5 py-2 bg-[#f2ca50] text-[#111319] font-bold text-xs rounded-lg hover:bg-[#ffe088] flex items-center gap-1">
                  {isProcessingDoc ? <><Loader2 className="w-3.5 h-3.5 animate-spin" /> Analyzing...</> : 'Summarize Paper'}
                </button>
              </div>
              {docSummaryOutput && (
                <div className="p-4 bg-[#1e1f26]/40 border border-[#f2ca50]/20 rounded-lg">
                  <h4 className="font-mono text-[11px] text-[#f2ca50] uppercase font-bold mb-2">Smart Summary</h4>
                  <p className="font-sans text-xs leading-relaxed text-gray-300 whitespace-pre-line">{docSummaryOutput}</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Viva Exam Prep Card */}
        <div className="glass-card bg-[#111319] border border-[#00f1fe]/20 rounded-xl lg:col-span-4 p-6 relative">
          <div className="flex items-center gap-2 mb-3">
            <HelpCircle className="text-[#00f1fe] w-5 h-5 animate-pulse" />
            <h3 className="font-display text-base font-semibold text-white">Viva Prep</h3>
          </div>
          <p className="text-xs text-[#d0c5af] mb-4">Generate predictive oral examination questions.</p>
          
          <div className="bg-[#1e1f26] p-3 rounded-lg border border-white/5 mb-4">
            <input type="text" value={vivaTopic} onChange={(e) => setVivaTopic(e.target.value)} className="w-full bg-transparent border-none text-white text-xs focus:ring-0 outline-none" placeholder="e.g. Microprocessors" />
          </div>
          <button onClick={handleGenerateViva} disabled={isGeneratingViva} className="w-full py-2.5 bg-[#00f1fe]/10 text-[#00f1fe] border border-[#00f1fe]/30 rounded-lg hover:bg-[#00f1fe] hover:text-[#111319] font-bold text-xs flex justify-center gap-1.5">
            {isGeneratingViva ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <><Sparkles className="w-3.5 h-3.5" /> Generate</>}
          </button>
          
          <div className="space-y-3 mt-4 max-h-[150px] overflow-y-auto">
            {vivaQuestions.map((viva) => (
              <div key={viva.id} className="p-3 bg-[#0c0e14] border border-white/5 rounded-lg text-left">
                <p className="text-xs font-semibold text-white mb-2">{viva.question}</p>
                <button onClick={() => toggleRevealAnswer(viva.id)} className="text-[10px] font-mono text-[#00f1fe] hover:underline flex items-center gap-1 outline-none">
                  {revealedVivaId === viva.id ? <><ChevronUp className="w-3 h-3" /> Hide</> : <><ChevronDown className="w-3 h-3" /> Reveal</>}
                </button>
                {revealedVivaId === viva.id && <p className="text-xs text-gray-400 mt-2 bg-white/[0.02] p-2 rounded border-l border-[#00f1fe]">{viva.answerText}</p>}
              </div>
            ))}
          </div>
        </div>

        {/* Concept Simplifier Panel */}
        <div className="glass-card bg-[#111319] border border-white/5 rounded-xl lg:col-span-12 p-6">
          <div className="flex justify-between items-center mb-5 border-b border-white/5 pb-2">
            <h3 className="font-display text-base font-semibold text-white flex items-center gap-2">
              <Brain className="text-[#00f1fe] w-5 h-5" /> Concept Simplifier
            </h3>
          </div>
          <form onSubmit={handleCustomConceptSearch} className="flex gap-2 mb-4">
            <input type="text" placeholder="Explain a complex concept (e.g. MOSFET operation)..." value={customConceptQuery} onChange={(e) => setCustomConceptQuery(e.target.value)} className="flex-1 bg-[#0c0e14] border border-white/10 rounded px-3 py-2 text-xs text-white focus:border-[#00f1fe] outline-none" />
            <button type="submit" className="px-4 py-2 bg-[#f2ca50] text-[#111319] rounded font-bold text-xs">Simplify</button>
          </form>
          {activeConceptDetail && (
            <div className="p-4 bg-[#1e1f26]/70 border border-[#00f1fe]/20 rounded-lg text-left">
              <span className="text-xs font-bold text-white block mb-2">{activeConceptDetail.concept}</span>
              <p className="text-white text-xs bg-amber-500/10 p-2.5 rounded border border-amber-500/20 italic">"{activeConceptDetail.simpleExplanation}"</p>
            </div>
          )}
        </div>

        {/* NEW COMPONENT: COMPETITIVE EXAMS ENGINE (GATE, UPSC, MPSC) */}
        <div className="glass-card bg-[#0c0e14] border border-[#f2ca50]/30 shadow-[0_0_20px_rgba(242,202,80,0.05)] rounded-xl lg:col-span-12 p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#f2ca50]/[0.03] rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 border-b border-white/10 pb-4">
            <div>
              <h3 className="font-display text-xl font-bold text-white flex items-center gap-2 mb-1">
                <Landmark className="text-[#f2ca50] w-6 h-6" />
                Competitive Examination Engine
              </h3>
              <p className="font-sans text-xs text-[#d0c5af] max-w-xl leading-relaxed">
                Dedicated preparation environments for higher studies and government administration. Switch tracks below to load relevant syllabi and mock engines.
              </p>
            </div>
            
            {/* Exam Track Selectors */}
            <div className="flex bg-[#1e1f26] p-1 rounded-lg border border-white/5">
              <button 
                onClick={() => setActiveExamTrack('GATE')}
                className={`px-6 py-2 rounded-md font-mono text-[10px] font-bold uppercase transition-all ${
                  activeExamTrack === 'GATE' ? 'bg-[#f2ca50] text-[#111319] shadow-md' : 'text-gray-400 hover:text-white'
                }`}
              >
                GATE Prep
              </button>
              <button 
                onClick={() => setActiveExamTrack('UPSC')}
                className={`px-6 py-2 rounded-md font-mono text-[10px] font-bold uppercase transition-all ${
                  activeExamTrack === 'UPSC' ? 'bg-[#00f1fe] text-[#111319] shadow-md' : 'text-gray-400 hover:text-white'
                }`}
              >
                UPSC
              </button>
              <button 
                onClick={() => setActiveExamTrack('MPSC')}
                className={`px-6 py-2 rounded-md font-mono text-[10px] font-bold uppercase transition-all ${
                  activeExamTrack === 'MPSC' ? 'bg-emerald-400 text-[#111319] shadow-md' : 'text-gray-400 hover:text-white'
                }`}
              >
                MPSC
              </button>
            </div>
          </div>

          {/* Dynamic Content Based on Selected Track */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
            
            {/* GATE Track */}
            {activeExamTrack === 'GATE' && (
              <>
                <div className="bg-[#111319] p-5 rounded-lg border border-white/5 hover:border-[#f2ca50]/50 transition-colors">
                  <Compass className="w-5 h-5 text-[#f2ca50] mb-3" />
                  <h4 className="font-sans text-sm font-bold text-white mb-2">Subject-Wise Deep Dive</h4>
                  <p className="text-xs text-gray-400 mb-4">Analyze high-weightage topics like Signals and Systems, Digital Circuits, and Electromagnetics.</p>
                  <button className="text-[10px] font-mono text-[#f2ca50] flex items-center gap-1 uppercase hover:underline">Start Analysis <ArrowRight className="w-3 h-3" /></button>
                </div>
                <div className="bg-[#111319] p-5 rounded-lg border border-white/5 hover:border-[#f2ca50]/50 transition-colors">
                  <BookOpen className="w-5 h-5 text-[#f2ca50] mb-3" />
                  <h4 className="font-sans text-sm font-bold text-white mb-2">Formula Revision Engine</h4>
                  <p className="text-xs text-gray-400 mb-4">Access instantly generated short-notes and crucial Network Theory mathematical equations.</p>
                  <button className="text-[10px] font-mono text-[#f2ca50] flex items-center gap-1 uppercase hover:underline">Generate Notes <ArrowRight className="w-3 h-3" /></button>
                </div>
                <div className="bg-[#111319] p-5 rounded-lg border border-white/5 hover:border-[#f2ca50]/50 transition-colors">
                  <CheckCircle className="w-5 h-5 text-[#f2ca50] mb-3" />
                  <h4 className="font-sans text-sm font-bold text-white mb-2">PYQ & Mock MCQs</h4>
                  <p className="text-xs text-gray-400 mb-4">Simulate GATE examination environments with timed Previous Year Question breakdowns.</p>
                  <button className="text-[10px] font-mono text-[#f2ca50] flex items-center gap-1 uppercase hover:underline">Launch Simulator <ArrowRight className="w-3 h-3" /></button>
                </div>
              </>
            )}

            {/* UPSC Track */}
            {activeExamTrack === 'UPSC' && (
              <>
                <div className="bg-[#111319] p-5 rounded-lg border border-white/5 hover:border-[#00f1fe]/50 transition-colors">
                  <Landmark className="w-5 h-5 text-[#00f1fe] mb-3" />
                  <h4 className="font-sans text-sm font-bold text-white mb-2">Current Affairs Synthesizer</h4>
                  <p className="text-xs text-gray-400 mb-4">Daily automated summaries of The Hindu and Indian Express filtered for Prelims relevance.</p>
                  <button className="text-[10px] font-mono text-[#00f1fe] flex items-center gap-1 uppercase hover:underline">Read Today's Brief <ArrowRight className="w-3 h-3" /></button>
                </div>
                <div className="bg-[#111319] p-5 rounded-lg border border-white/5 hover:border-[#00f1fe]/50 transition-colors">
                  <Edit className="w-5 h-5 text-[#00f1fe] mb-3" />
                  <h4 className="font-sans text-sm font-bold text-white mb-2">Mains Answer Guidance</h4>
                  <p className="text-xs text-gray-400 mb-4">Submit written answers for AI grading on structure, content depth, and official UPSC directives.</p>
                  <button className="text-[10px] font-mono text-[#00f1fe] flex items-center gap-1 uppercase hover:underline">Submit Answer <ArrowRight className="w-3 h-3" /></button>
                </div>
                <div className="bg-[#111319] p-5 rounded-lg border border-white/5 hover:border-[#00f1fe]/50 transition-colors">
                  <PlayCircle className="w-5 h-5 text-[#00f1fe] mb-3" />
                  <h4 className="font-sans text-sm font-bold text-white mb-2">Topic Simplification</h4>
                  <p className="text-xs text-gray-400 mb-4">Break down complex historical events, polity structures, and economic surveys into easy mnemonics.</p>
                  <button className="text-[10px] font-mono text-[#00f1fe] flex items-center gap-1 uppercase hover:underline">Explore Topics <ArrowRight className="w-3 h-3" /></button>
                </div>
              </>
            )}

            {/* MPSC Track */}
            {activeExamTrack === 'MPSC' && (
              <>
                <div className="bg-[#111319] p-5 rounded-lg border border-white/5 hover:border-emerald-500/50 transition-colors">
                  <Compass className="w-5 h-5 text-emerald-400 mb-3" />
                  <h4 className="font-sans text-sm font-bold text-white mb-2">State-Specific Preparation</h4>
                  <p className="text-xs text-gray-400 mb-4">Dedicated modules focusing heavily on the Geography, History, and socio-economics of Maharashtra.</p>
                  <button className="text-[10px] font-mono text-emerald-400 flex items-center gap-1 uppercase hover:underline">Load State Syllabus <ArrowRight className="w-3 h-3" /></button>
                </div>
                <div className="bg-[#111319] p-5 rounded-lg border border-white/5 hover:border-emerald-500/50 transition-colors">
                  <Edit className="w-5 h-5 text-emerald-400 mb-3" />
                  <h4 className="font-sans text-sm font-bold text-white mb-2">Marathi & English Lexicon</h4>
                  <p className="text-xs text-gray-400 mb-4">Dual-language daily revision system and vocabulary builder for descriptive language papers.</p>
                  <button className="text-[10px] font-mono text-emerald-400 flex items-center gap-1 uppercase hover:underline">Start Revision <ArrowRight className="w-3 h-3" /></button>
                </div>
                <div className="bg-[#111319] p-5 rounded-lg border border-white/5 hover:border-emerald-500/50 transition-colors">
                  <CheckCircle className="w-5 h-5 text-emerald-400 mb-3" />
                  <h4 className="font-sans text-sm font-bold text-white mb-2">CSAT & General Studies MCQs</h4>
                  <p className="text-xs text-gray-400 mb-4">Practice aptitude and GS sets mapped directly to recent MPSC preliminary examination trends.</p>
                  <button className="text-[10px] font-mono text-emerald-400 flex items-center gap-1 uppercase hover:underline">Take Mock Test <ArrowRight className="w-3 h-3" /></button>
                </div>
              </>
            )}
            
          </div>
        </div>

      </div>
    </div>
  );
}