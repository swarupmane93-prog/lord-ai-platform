"use client";

import React, { useState } from 'react';
import Link from 'next/link';
// HACKATHON BYPASS: Commented out Clerk import to disable login requirement
// import { useUser, UserButton } from "@clerk/nextjs";
import { 
  FileText, 
  Briefcase, 
  GraduationCap, 
  ArrowRight,
  TrendingUp,
  Send,
  Sparkle,
  Zap,
  RotateCcw,
  Bot,
  User
} from 'lucide-react';

interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
}

export default function Dashboard() {
  // HACKATHON BYPASS: Commented out to prevent Clerk from checking auth status
  // const { user } = useUser();

  const [chatInput, setChatInput] = useState<string>('');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { 
      sender: 'ai', 
      text: "Hello! I am LORD AI, your academic & placement mentor. Ask me anything – from system design patterns and DSA doubts to resume improvements!" 
    }
  ]);
  const [isChatLoading, setIsChatLoading] = useState<boolean>(false);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || isChatLoading) return;

    const userMsg = chatInput.trim();
    
    // Explicitly define this as a ChatMessage so TypeScript doesn't panic
    const newUserMessage: ChatMessage = { sender: 'user', text: userMsg };
    const updatedMsgs: ChatMessage[] = [...chatMessages, newUserMessage];
    
    setChatMessages(updatedMsgs);
    setChatInput('');
    setIsChatLoading(true);

    try {
      const response = await fetch('/api/jd-discussion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedMsgs,
          jobDescription: 'Focused on Senior Frontend Engineer & Computer Science master track.'
        })
      });

      if (!response.ok) throw new Error('API server returned error');
      
      const data = await response.json();
      
      const aiResponse: ChatMessage = { 
        sender: 'ai', 
        text: data.reply || "I didn't receive a clean reply. Let me recalculate that." 
      };
      
      setChatMessages(prev => [...prev, aiResponse]);
    } catch (err) {
      console.error('Chat error:', err);
      const errorResponse: ChatMessage = { 
        sender: 'ai', 
        text: "I am having temporary trouble checking my neural nodes. However, you can review system caching, practice Big-O complexities, or try generating high-impact bullets right now!" 
      };
      setChatMessages(prev => [...prev, errorResponse]);
    } finally {
      setIsChatLoading(false);
    }
  };

  const handleResetChat = () => {
    setChatMessages([
      { 
        sender: 'ai', 
        text: "Hello! I am LORD AI. Ready to refine your computer science profile, simplify engineering topics, or test your behavioral readiness. What is your goal today?" 
      }
    ]);
  };

  return (
    <div className="flex flex-col gap-10 w-full animate-fadeIn pb-12 p-8 bg-[#0a0a0a] min-h-screen">
      
      <div className="flex justify-between items-start w-full max-w-7xl mx-auto">
        <div className="text-left max-w-3xl">
          <div className="flex items-center gap-2 mb-3">
            <span className="font-mono text-[9px] bg-[#f2ca50]/10 text-[#f2ca50] px-3 py-1 rounded-sm border border-[#f2ca50]/20 font-bold uppercase tracking-[0.2em]">
              Command Center Active
            </span>
            <span className="text-[10px] text-white/40 font-mono tracking-wider">• Candidate Portal</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-extralight tracking-tight text-white leading-tight">
            {/* HACKATHON BYPASS: Hardcoded "Leader" instead of user.firstName */}
            Welcome back, <span className="text-[#f2ca50] font-bold">Leader</span>
          </h1>
          <p className="font-display text-lg md:text-xl text-white/50 font-light mt-1.5">
            Your AI Academic &amp; Career Placement Ecosystem
          </p>
        </div>
        
        <div className="bg-white/5 p-2 rounded-full border border-white/10 hover:border-[#f2ca50]/50 transition-all">
          {/* HACKATHON BYPASS: Commented out UserButton */}
          {/* <UserButton /> */}
        </div>
      </div>

      <div className="w-full max-w-7xl mx-auto flex flex-col gap-10">
        <div className="glass-card rounded-lg p-6 md:p-8 bg-gradient-to-br from-[#1b1c23] to-[#121319] border border-white/5 text-left">
          <h3 className="font-display text-xs uppercase tracking-[0.2em] text-[#f2ca50] font-semibold mb-6 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-[#f2ca50]" />
            PLACEMENT READINESS INDEX
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-white/[0.02] border border-white/5 rounded-md hover:border-[#f2ca50]/30 transition-all">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs text-white/60 font-medium font-sans">Placement Readiness</span>
                <span className="font-mono text-xs text-[#f2ca50] font-bold">68%</span>
              </div>
              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-[#f2ca50] w-[68%] transition-all duration-1000" />
              </div>
              <p className="text-[10px] text-white/40 mt-2 font-mono">Target: Silicon Valley Recruiter Bar</p>
            </div>

            <div className="p-4 bg-white/[0.02] border border-white/5 rounded-md hover:border-[#f2ca50]/30 transition-all">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs text-white/60 font-medium font-sans">Resume Strength</span>
                <span className="font-mono text-xs text-[#f2ca50] font-bold">82%</span>
              </div>
              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-[#f2ca50] w-[82%] transition-all duration-1000" />
              </div>
              <p className="text-[10px] text-white/40 mt-2 font-mono">ATS Compatibility Level: Excellent</p>
            </div>

            <div className="p-4 bg-white/[0.02] border border-white/5 rounded-md hover:border-[#f2ca50]/30 transition-all">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs text-white/60 font-medium font-sans">Interview Confidence</span>
                <span className="font-mono text-xs text-[#f2ca50] font-bold">61%</span>
              </div>
              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-[#f2ca50] w-[61%] transition-all duration-1000" />
              </div>
              <p className="text-[10px] text-white/40 mt-2 font-mono">STAR Behavioral Assessment Active</p>
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-display text-sm font-light uppercase tracking-widest text-[#F2F2F2]">
              Ecosystem Core Modules
            </h3>
            <span className="text-[10px] font-mono text-[#f2ca50] uppercase tracking-widest">Select to Enter</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <div className="glass-card hover:scale-[1.01] hover:border-[#f2ca50]/40 transition-all duration-300 p-6 rounded-md flex flex-col justify-between text-left h-[240px] relative overflow-hidden group bg-[#111319] border border-white/5">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#f2ca50]/[0.02] rounded-full blur-2xl pointer-events-none group-hover:bg-[#f2ca50]/[0.05] transition-all"></div>
              <div>
                <div className="w-10 h-10 rounded bg-[#f2ca50]/10 border border-[#f2ca50]/20 flex items-center justify-center mb-4">
                  <FileText className="w-5 h-5 text-[#f2ca50]" />
                </div>
                <h4 className="font-display text-lg font-bold text-white mb-0 group-hover:text-[#f2ca50] transition-colors uppercase tracking-wide">
                  RESUME ASSISTANT
                </h4>
                <p className="text-[10px] text-[#f2ca50] font-bold tracking-widest mb-3 uppercase">
                  LORD AI
                </p>
                <p className="font-sans text-xs text-white/60 leading-relaxed font-light max-w-sm">
                  Grade your CV against recruiters' standards. Build metric-heavy experience blocks and generate instant ATS-optimized bullet points.
                </p>
              </div>
              <Link 
                href="/resume-assistant"
                className="mt-4 px-5 py-2.5 bg-white/5 border border-white/10 hover:border-[#f2ca50] hover:bg-[#f2ca50] hover:text-[#111319] text-white font-sans font-bold text-[10px] uppercase tracking-[0.15em] rounded-full transition-all self-start flex items-center gap-1.5 cursor-pointer w-max"
              >
                Optimize Resume
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="glass-card hover:scale-[1.01] hover:border-[#f2ca50]/40 transition-all duration-300 p-6 rounded-md flex flex-col justify-between text-left h-[240px] relative overflow-hidden group bg-[#111319] border border-white/5">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#f2ca50]/[0.02] rounded-full blur-2xl pointer-events-none group-hover:bg-[#f2ca50]/[0.05] transition-all"></div>
              <div>
                <div className="w-10 h-10 rounded bg-[#f2ca50]/10 border border-[#f2ca50]/20 flex items-center justify-center mb-4">
                  <Briefcase className="w-5 h-5 text-[#f2ca50]" />
                </div>
                <h4 className="font-display text-lg font-light text-white mb-2 group-hover:text-[#f2ca50] transition-colors">
                  Placement Assistant
                </h4>
                <p className="font-sans text-xs text-white/60 leading-relaxed font-light max-w-sm">
                  Launch interactive HR simulator interviews and study comprehensive domain prep guides. Grade behavioral responses on real metrics.
                </p>
              </div>
              <Link 
                href="/placement-assistant"
                className="mt-4 px-5 py-2.5 bg-white/5 border border-white/10 hover:border-[#f2ca50] hover:bg-[#f2ca50] hover:text-[#111319] text-white font-sans font-bold text-[10px] uppercase tracking-[0.15em] rounded-full transition-all self-start flex items-center gap-1.5 cursor-pointer w-max"
              >
                Start Placement Prep
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="glass-card hover:scale-[1.01] hover:border-[#f2ca50]/40 transition-all duration-300 p-6 rounded-md flex flex-col justify-between text-left h-[240px] relative overflow-hidden group bg-[#111319] border border-white/5">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#f2ca50]/[0.02] rounded-full blur-2xl pointer-events-none group-hover:bg-[#f2ca50]/[0.05] transition-all"></div>
              <div>
                <div className="w-10 h-10 rounded bg-[#f2ca50]/10 border border-[#f2ca50]/20 flex items-center justify-center mb-4">
                  <GraduationCap className="w-5 h-5 text-[#f2ca50]" />
                </div>
                <h4 className="font-display text-lg font-light text-white mb-2 group-hover:text-[#f2ca50] transition-colors">
                  Student Assistant
                </h4>
                <p className="font-sans text-xs text-white/60 leading-relaxed font-light max-w-sm">
                  Analyze and summarize messy lecture notes, syllabus curriculum lists, or reference PDFs with deep structured AI outlines.
                </p>
              </div>
              <Link 
                href="/student-assistant"
                className="mt-4 px-5 py-2.5 bg-white/5 border border-white/10 hover:border-[#f2ca50] hover:bg-[#f2ca50] hover:text-[#111319] text-white font-sans font-bold text-[10px] uppercase tracking-[0.15em] rounded-full transition-all self-start flex items-center gap-1.5 cursor-pointer w-max"
              >
                Upload PDF
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="glass-card hover:scale-[1.01] hover:border-[#f2ca50]/40 transition-all duration-300 p-6 rounded-md flex flex-col justify-between text-left h-[240px] relative overflow-hidden group bg-[#111319] border border-white/5">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#f2ca50]/[0.02] rounded-full blur-2xl pointer-events-none group-hover:bg-[#f2ca50]/[0.05] transition-all"></div>
              <div>
                <div className="w-10 h-10 rounded bg-[#f2ca50]/10 border border-[#f2ca50]/20 flex items-center justify-center mb-4">
                  <Zap className="w-5 h-5 text-[#f2ca50]" />
                </div>
                <h4 className="font-display text-lg font-light text-white mb-2 group-hover:text-[#f2ca50] transition-colors">
                  Self Improvement Protocols
                </h4>
                <p className="font-sans text-xs text-white/60 leading-relaxed font-light max-w-sm">
                  Keep an interactive daily discipline checklist, simplify complex intellectual words instantly, and build long-term retention rules.
                </p>
              </div>
              <Link 
                href="/self-improvement"
                className="mt-4 px-5 py-2.5 bg-white/5 border border-white/10 hover:border-[#f2ca50] hover:bg-[#f2ca50] hover:text-[#111319] text-white font-sans font-bold text-[10px] uppercase tracking-[0.15em] rounded-full transition-all self-start flex items-center gap-1.5 cursor-pointer w-max"
              >
                Focus Core Streamline
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

          </div>
        </div>

        <div className="glass-card rounded-md p-6 border border-white/10 bg-[#14151b] text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4 mb-5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-[#f2ca50]/10 rounded border border-[#f2ca50]/30 flex items-center justify-center">
                <Bot className="w-5 h-5 text-[#f2ca50] animate-pulse" />
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold text-white uppercase tracking-wider">
                  Ask LORD AI
                </h3>
                <p className="text-[10px] text-white/50 font-sans">Your real-time academic assistant &amp; placement mentor</p>
              </div>
            </div>
            
            <button 
              onClick={handleResetChat}
              className="flex items-center gap-1 px-3 py-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded text-[9px] font-mono text-white/60 uppercase transition-colors"
              title="Reset Chat Session"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Mentor</span>
            </button>
          </div>

          <div className="bg-[#0c0d12] border border-white/5 rounded p-4 h-64 overflow-y-auto mb-4 font-sans text-xs flex flex-col gap-3">
            {chatMessages.map((msg, idx) => (
              <div 
                key={idx} 
                className={`flex gap-2.5 p-3 rounded max-w-[85%] ${
                  msg.sender === 'user' 
                    ? 'bg-[#1e1f26] border border-white/10 self-end text-right flex-row-reverse' 
                    : 'bg-white/[0.03] border border-white/5 self-start text-left'
                }`}
              >
                <div className="w-6 h-6 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  {msg.sender === 'user' ? (
                    <User className="w-3.5 h-3.5 text-white/80" />
                  ) : (
                    <Sparkle className="w-3.5 h-3.5 text-[#f2ca50]" />
                  )}
                </div>
                <div className="flex-1 whitespace-pre-wrap leading-relaxed">
                  {msg.text}
                </div>
              </div>
            ))}

            {isChatLoading && (
              <div className="bg-white/[0.03] border border-white/5 rounded p-3 self-start flex gap-2.5 max-w-[85%] text-left">
                <div className="w-6 h-6 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Bot className="w-3.5 h-3.5 text-[#f2ca50] animate-spin" />
                </div>
                <span className="text-white/40 italic font-mono text-[10px] animate-pulse">LORD AI is thinking...</span>
              </div>
            )}
          </div>

          <form onSubmit={handleSendMessage} className="flex gap-2.5">
            <input 
              type="text" 
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Type code doubts, resume questions, or mock interview queries..."
              className="flex-1 bg-[#0c0d12] border border-white/10 focus:border-[#f2ca50] rounded px-4 py-3 text-white text-xs font-sans outline-none transition-all placeholder-white/30"
              disabled={isChatLoading}
            />
            <button 
              type="submit"
              className="px-5 bg-[#f2ca50] hover:bg-[#e6ba39] disabled:bg-[#f2ca50]/50 text-[#111319] rounded flex items-center justify-center transition-all cursor-pointer disabled:cursor-not-allowed"
              disabled={isChatLoading || !chatInput.trim()}
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}