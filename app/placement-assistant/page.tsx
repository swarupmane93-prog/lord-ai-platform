"use client";



import React, { useState, useRef, useEffect } from 'react';

import {

  Send,

  MapPin,

  Terminal,

  Play,

  CheckCircle,

  XCircle,

  Sparkles,

  Clock,

  Building2,

  Award,

  Mic,

  Volume2,

  RefreshCw,

  Loader2,

  Lock,

  Plus

} from 'lucide-react';



// --- INTERFACES (Keeps TypeScript Bug-Free) ---

interface ChatMessage {

  id: string;

  sender: 'user' | 'ai';

  text: string;

  timestamp: string;

}



interface TechRoadmapPhase {

  id: string;

  phase: string;

  title: string;

  status: 'Completed' | 'Active' | 'Upcoming';

  details: string;

}



interface CompanyIntel {

  id: string;

  name: string;

  logoLetter: string;

  matchType: 'High Match' | 'Pending' | 'AI Recommended';

  focus: string;

  interviewPrepGuide: string;

}



interface CodingChallenge {

  id: string;

  title: string;

  difficulty: 'Easy' | 'Medium' | 'Hard';

  completed: boolean;

}



export default function PlacementAssistant() {

  // Placement Chat Discussion States

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([

    {

      id: 'm1',

      sender: 'user',

      text: 'Can you break down the required skills for the Senior Frontend role based on the JD I uploaded?',

      timestamp: '7:36 PM'

    },

    {

      id: 'm2',

      sender: 'ai',

      text: `Here is the technical breakdown:\n\n* **High Priority**: Advanced React architectural patterns, Web Performance Optimization, TypeScript mastery.\n* **Medium Priority**: GraphQL schema design, CI/CD pipelines (GitHub Actions).\n* **Low Priority**: Basic Node.js setups (Your experiences matches and exceeds targets).\n\nWould you like me to generate a personalized coding quiz or a custom study roadmap step?`,

      timestamp: '7:37 PM'

    }

  ]);

  const [chatInput, setChatInput] = useState<string>('');

  const [isSendingChat, setIsSendingChat] = useState<boolean>(false);

  const chatBottomRef = useRef<HTMLDivElement>(null);



  // Roadmap list

  const [roadmap, setRoadmap] = useState<TechRoadmapPhase[]>([

    {

      id: 'p1',

      phase: 'Phase 1',

      title: 'Data Structures & Algorithms',

      status: 'Completed',

      details: '100% Completed (Dynamic programming and advanced graphing keys).'

    },

    {

      id: 'p2',

      phase: 'Phase 2 (Active)',

      title: 'System Design Patterns',

      status: 'Active',

      details: 'Reviewing caching strategies, microservices boundaries, and CDNs.'

    },

    {

      id: 'p3',

      phase: 'Phase 3',

      title: 'Mock Interviews (Behavioral)',

      status: 'Upcoming',

      details: 'HR behavioral responses, scenario framing, and conflict resolution.'

    }

  ]);



  // Company intelligence

  const [selectedCompanyIntel, setSelectedCompanyIntel] = useState<CompanyIntel | null>(null);

  const companies: CompanyIntel[] = [

    {

      id: 'c1',

      name: 'GlobalTech Systems',

      logoLetter: 'G',

      matchType: 'High Match',

      focus: 'Focus: Distributed Systems, Go, Kubernetes',

      interviewPrepGuide: 'Focus extensively on CAP theorem variables and multi-datacenter consensus protocols. Be ready for a 45-minute architectural whiteboard session deploying stateful Kubernetes workloads.'

    },

    {

      id: 'c2',

      name: 'FinServe Analytics',

      logoLetter: 'F',

      matchType: 'Pending',

      focus: 'Focus: Python, Data Pipelines, AWS',

      interviewPrepGuide: 'Prep heavily on stream processing architectures (Kafka/Kinesis), AWS serverless paradigms, and distributed SQL transactions queries optimizer.'

    },

    {

      id: 'c3',

      name: 'NeuroStart Inc.',

      logoLetter: '★',

      matchType: 'AI Recommended',

      focus: 'Focus: LLM Integration, Next.js, Vector DBs',

      interviewPrepGuide: 'Key focus: Semantic search matching metrics, Retrieval-Augmented Generation (RAG) fine-tuning, vector similarity indices, and sub-second React hydration.'

    }

  ];



  // Coding Challenges states

  const [easySolved, setEasySolved] = useState<number>(42);

  const [mediumSolved, setMediumSolved] = useState<number>(28);

  const [hardSolved, setHardSolved] = useState<number>(5);



  const [challenges, setChallenges] = useState<CodingChallenge[]>([

    { id: 'ch1', title: 'LRU Cache Implementation', difficulty: 'Medium', completed: true },

    { id: 'ch2', title: 'Trapping Rain Water', difficulty: 'Hard', completed: false },

    { id: 'ch3', title: 'Two Sum Map Pointer', difficulty: 'Easy', completed: true }

  ]);

  const [newChallengeTitle, setNewChallengeTitle] = useState<string>('');

  const [newChallengeDifficulty, setNewChallengeDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Medium');



  // HR Simulator states

  const [showHrSimulator, setShowHrSimulator] = useState<boolean>(false);

  const [hrMessages, setHrMessages] = useState<ChatMessage[]>([

    {

      id: 'hr1',

      sender: 'ai',

      text: 'Welcome to your behavioral evaluator. I act as an HR Senior Recruiter. Let\'s begin: Tell me about a time you had to deal with a severe performance issue on production that affected users. What was your systematic debugging strategy?',

      timestamp: 'Active'

    }

  ]);

  const [hrInput, setHrInput] = useState<string>('');

  const [isHrResponding, setIsHrResponding] = useState<boolean>(false);

  const [hrTelemetry, setHrTelemetry] = useState<Record<string, string>>({

    communication: 'Pending',

    clarity: 'Pending',

    technicalAccuracy: 'Pending'

  });



  useEffect(() => {

    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });

  }, [chatMessages, hrMessages]);



  // Simulated JD Chat sender handler

  const handleSendMessage = async () => {

    if (!chatInput.trim()) return;

    const userMsg: ChatMessage = {

      id: `u-${Date.now()}`,

      sender: 'user',

      text: chatInput,

      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

    };

   

    setChatMessages(prev => [...prev, userMsg]);

    setChatInput('');

    setIsSendingChat(true);



    // Simulate API delay for UI testing

    setTimeout(() => {

      setChatMessages(prev => [...prev, {

        id: `ai-${Date.now()}`,

        sender: 'ai',

        text: 'I have analyzed the new parameters. Your roadmap has been updated. Should we dive into technical mock questions?',

        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

      }]);

      setIsSendingChat(false);

    }, 1500);

  };



  const handleAddChallenge = (completed: boolean) => {

    if (!newChallengeTitle.trim()) {

      alert('Please enter a challenge name to track.');

      return;

    }

    const newCh: CodingChallenge = {

      id: `cch-${Date.now()}`,

      title: newChallengeTitle.trim(),

      difficulty: newChallengeDifficulty,

      completed: completed

    };



    setChallenges(prev => [newCh, ...prev]);

    setNewChallengeTitle('');



    if (completed) {

      if (newChallengeDifficulty === 'Easy') setEasySolved(prev => prev + 1);

      if (newChallengeDifficulty === 'Medium') setMediumSolved(prev => prev + 1);

      if (newChallengeDifficulty === 'Hard') setHardSolved(prev => prev + 1);

    }

  };



  // Simulated HR simulator messaging

  const handleSendHrResponse = async () => {

    if (!hrInput.trim()) return;

    const userMsg: ChatMessage = {

      id: `hru-${Date.now()}`,

      sender: 'user',

      text: hrInput,

      timestamp: 'Awaiting Eval'

    };



    setHrMessages(prev => [...prev, userMsg]);

    setHrInput('');

    setIsHrResponding(true);



    // Simulate HR AI evaluation delay

    setTimeout(() => {

      setHrMessages(prev => [...prev, {

        id: `hrai-${Date.now()}`,

        sender: 'ai',

        text: 'That is a strong STAR format response. For the next round, tell me about a time you disagreed with a senior engineer and how you handled it.',

        timestamp: 'Active'

      }]);



      setHrTelemetry({

        communication: '92%',

        clarity: '88%',

        problemSolving: '95%'

      });

      setIsHrResponding(false);

    }, 2500);

  };



  return (

    <div className="flex flex-col gap-8 w-full p-8 bg-[#0a0a0a] min-h-screen">

     

      {/* Strict Branding Header */}

      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-2 max-w-7xl mx-auto w-full">

        <div>

          <h2 className="font-display text-4xl font-black tracking-tight text-white mb-0 uppercase">PLACEMENT ASSISTANT</h2>

          <p className="font-sans text-sm font-bold tracking-widest text-[#f2ca50] uppercase mt-1">LORD AI</p>

          <p className="font-sans text-sm text-[#d0c5af] max-w-2xl mt-4">

            Your AI-driven placement preparation environment. Current target profile: <span className="text-[#00f1fe] font-medium font-mono">Senior Frontend Engineer</span>.

          </p>

        </div>

        <div className="flex gap-4">

          <div className="bg-[#1e1f26] px-4 py-2 rounded-lg border border-white/10 flex items-center gap-2">

            <div className="w-2 h-2 rounded-full bg-[#00f1fe] status-pulse"></div>

            <span className="font-mono text-[10px] text-[#00f1fe] uppercase font-bold tracking-wider">AI Core Online</span>

          </div>

        </div>

      </div>



      {/* Main Bento Blocks */}

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start max-w-7xl mx-auto w-full">

       

        {/* Chat Analyzer & Discussion dialog */}

        <section className="md:col-span-8 glass-card bg-[#111319] border border-white/5 rounded-xl p-6 flex flex-col h-[520px]">

          <div className="flex justify-between items-center mb-4 border-b border-white/5 pb-3">

            <h2 className="font-display text-sm font-semibold text-white flex items-center gap-2">

              <Sparkles className="text-[#00f1fe] w-4 h-4 animate-pulse" />

              JD Analyzer &amp; Discussion

            </h2>

            <span className="font-mono text-[9px] bg-white/[0.04] px-2.5 py-1 rounded border border-white/5 text-[#d0c5af]">TechCorp Inc.</span>

          </div>



          <div className="flex-grow overflow-y-auto flex flex-col gap-4 pr-1 mb-4">

            {chatMessages.map((msg) => (

              <div

                key={msg.id}

                className={`flex flex-col max-w-[85%] ${

                  msg.sender === 'user' ? 'self-end items-end' : 'self-start items-start'

                }`}

              >

                <div

                  className={`p-3.5 rounded-xl text-xs font-sans leading-relaxed whitespace-pre-wrap ${

                    msg.sender === 'user'

                      ? 'bg-[#282a30] text-white rounded-tr-none border border-white/5'

                      : 'bg-[#1e1f26] text-[#e2e2eb] rounded-tl-none border border-[#00f1fe]/15 shadow-md shadow-[#00f1fe]/2'

                  }`}

                >

                  {msg.text}

                </div>

                <span className="text-[9px] font-mono text-gray-500 mt-1 pl-1 pr-1">{msg.timestamp}</span>

              </div>

            ))}

           

            {isSendingChat && (

              <div className="self-start flex items-center gap-2 bg-[#1e1f26] p-3 border border-[#00f1fe]/15 rounded-xl rounded-tl-none text-xs text-[#00f1fe] font-sans">

                <Loader2 className="w-3.5 h-3.5 animate-spin" />

                <span>Core generating technical breakdown...</span>

              </div>

            )}

            <div ref={chatBottomRef} />

          </div>



          <div className="relative mt-auto">

            <input

              type="text"

              value={chatInput}

              onChange={(e) => setChatInput(e.target.value)}

              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}

              placeholder="Ask about specific technical requirements or interview stages..."

              className="w-full bg-[#0c0e14] border border-white/10 rounded-lg py-3.5 pl-4 pr-12 text-xs font-sans text-white focus:border-[#00f1fe] focus:ring-1 focus:ring-[#00f1fe] outline-none placeholder:text-gray-600"

            />

            <button

              onClick={handleSendMessage}

              disabled={isSendingChat}

              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-[#f2ca50] hover:bg-[#ffe088] disabled:bg-[#f2ca50]/50 rounded text-[#111319] transition-colors cursor-pointer"

            >

              <Send className="w-4 h-4" />

            </button>

          </div>

        </section>



        {/* Preparation Roadmap timeline card */}

        <section className="md:col-span-4 glass-card bg-[#111319] border border-white/5 rounded-xl p-6 relative overflow-hidden group">

          <div className="absolute inset-0 bg-gradient-to-br from-[#f2ca50]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

         

          <h2 className="font-display text-sm font-semibold text-white mb-5 relative z-10 flex items-center gap-2">

            <Award className="text-[#f2ca50] w-4.5 h-4.5" />

            Preparation Roadmap

          </h2>



          <div className="relative z-10 border-l border-white/10 ml-3 space-y-6">

            {roadmap.map((node) => (

              <div key={node.id} className="relative pl-5">

                <div className={`absolute w-3 h-3 rounded-full -left-[6.5px] top-1.5 shadow-[0_0_8px_rgba(242,202,80,0.4)] ${

                  node.status === 'Completed' ? 'bg-[#f2ca50]' : node.status === 'Active' ? 'bg-[#00f1fe] status-pulse' : 'bg-[#33343b] border border-white/20'

                }`} />

                <h3 className={`font-mono text-[9px] uppercase mb-0.5 font-bold ${

                  node.status === 'Completed' ? 'text-[#f2ca50]' : node.status === 'Active' ? 'text-[#00f1fe]' : 'text-gray-500'

                }`}>

                  {node.phase}

                </h3>

                <p className="font-sans text-xs font-semibold text-white">{node.title}</p>

                <p className="font-sans text-[11px] text-[#d0c5af] mt-0.5 leading-relaxed">{node.details}</p>

              </div>

            ))}

          </div>



          <button

            onClick={() => alert(`🚀 Full System Design curriculum is online! Complete Phase 2 tasks to unlock mock simulations.`)}

            className="w-full mt-6 py-2.5 bg-[#191b22] border border-white/5 rounded font-mono text-[10px] uppercase tracking-wider text-[#d0c5af] hover:bg-[#282a30] transition-colors font-semibold"

          >

            Expand Roadmap

          </button>

        </section>



        {/* Company Specific Guides section */}

        <section className="md:col-span-12">

          <h2 className="font-display text-sm font-semibold text-white mb-4">Company Specific Intel</h2>

         

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            {companies.map((company) => (

              <div

                key={company.id}

                onClick={() => setSelectedCompanyIntel(company)}

                className="glass-card bg-[#111319] border border-white/5 rounded-xl p-5 flex flex-col group cursor-pointer hover:border-[#f2ca50]/35 transition-all text-left"

              >

                <div className="flex justify-between items-start mb-4">

                  <div className="w-10 h-10 rounded bg-[#1e1f26] flex items-center justify-center border border-white/5 font-display text-base font-bold text-[#f2ca50]">

                    {company.logoLetter}

                  </div>

                 

                  <span className={`font-mono text-[9px] px-2 py-0.5 rounded uppercase font-bold tracking-wider ${

                    company.matchType === 'High Match'

                      ? 'text-[#f2ca50] bg-[#f2ca50]/10 border border-[#f2ca50]/20'

                      : company.matchType === 'AI Recommended'

                      ? 'text-[#00f1fe] bg-[#00f1fe]/10 border border-[#00f1fe]/20'

                      : 'text-gray-400 bg-white/[0.04]'

                  }`}>

                    {company.matchType}

                  </span>

                </div>

               

                <h3 className="font-sans text-sm font-bold text-white group-hover:text-[#f2ca50] transition-colors">{company.name}</h3>

                <p className="font-sans text-[11px] text-[#d0c5af] mt-1">{company.focus}</p>

              </div>

            ))}

          </div>

        </section>



        {/* Code challenges list logger */}

        <section className="md:col-span-8 glass-card bg-[#111319] border border-white/5 rounded-xl p-6">

          <div className="flex justify-between items-center mb-5 border-b border-white/5 pb-2">

            <h2 className="font-display text-sm font-semibold text-white flex items-center gap-2">

              <Terminal className="text-gray-500 w-4.5 h-4.5" />

              Coding Challenge Tracker

            </h2>

            <span className="font-mono text-[9px] text-[#d0c5af]">Last 30 Days</span>

          </div>



          <div className="grid grid-cols-3 gap-3 mb-5">

            <div className="bg-[#1e1f26]/50 border border-white/5 p-3.5 rounded-lg text-center">

              <div className="font-display text-2xl font-bold text-white">{easySolved}</div>

              <div className="font-mono text-[9px] uppercase text-[#d0c5af] mt-1 tracking-wider">Easy</div>

            </div>

           

            <div className="bg-[#1e1f26]/50 border border-[#f2ca50]/15 p-3.5 rounded-lg text-center relative overflow-hidden">

              <div className="absolute bottom-0 left-0 h-1 bg-[#f2ca50] w-3/4"></div>

              <div className="font-display text-2xl font-bold text-[#f2ca50]">{mediumSolved}</div>

              <div className="font-mono text-[9px] uppercase text-[#f2ca50] mt-1 tracking-wider">Medium</div>

            </div>



            <div className="bg-[#1e1f26]/50 border border-red-500/10 p-3.5 rounded-lg text-center">

              <div className="font-display text-2xl font-bold text-red-400">{hardSolved}</div>

              <div className="font-mono text-[9px] uppercase text-red-400 mt-1 tracking-wider">Hard</div>

            </div>

          </div>



          <div className="flex flex-col sm:flex-row gap-2 mb-4 bg-[#0c0e14]/50 p-2.5 rounded-lg border border-white/5">

            <input

              type="text"

              placeholder="Solved a LeetCode? Log title..."

              value={newChallengeTitle}

              onChange={(e) => setNewChallengeTitle(e.target.value)}

              className="flex-1 bg-[#1e1f26] border border-white/10 rounded px-2.5 py-1 text-xs text-white focus:outline-none"

            />

           

            <select

              value={newChallengeDifficulty}

              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setNewChallengeDifficulty(e.target.value as any)}

              className="bg-[#1e1f26] border border-white/10 rounded text-xs text-gray-300 px-2 py-1 outline-none"

            >

              <option value="Easy">Easy</option>

              <option value="Medium">Medium</option>

              <option value="Hard">Hard</option>

            </select>



            <button

              onClick={() => handleAddChallenge(true)}

              className="px-4 py-1.5 bg-[#f2ca50] hover:bg-[#ffe088] text-[#111319] rounded font-bold font-sans text-xs transition-transform active:scale-95"

            >

              Log Solved

            </button>

          </div>



          <div className="space-y-2.5 max-h-[160px] overflow-y-auto pr-1">

            {challenges.map((ch) => (

              <div key={ch.id} className="flex justify-between items-center py-2.5 border-b border-white/5 last:border-none">

                <div className="flex items-center gap-2.5">

                  {ch.completed ? <CheckCircle className="w-4 h-4 text-emerald-400" /> : <XCircle className="w-4 h-4 text-red-400" />}

                  <span className="font-sans text-xs text-white">{ch.title}</span>

                </div>

               

                <span className={`font-mono text-[9px] px-2 py-0.5 rounded border ${

                  ch.difficulty === 'Easy' ? 'text-emerald-400 border-emerald-400/20 bg-emerald-400/5' : ch.difficulty === 'Medium' ? 'text-[#f2ca50] border-[#f2ca50]/20 bg-[#f2ca50]/5' : 'text-red-400 border-red-400/20 bg-red-400/5'

                }`}>

                  {ch.difficulty}

                </span>

              </div>

            ))}

          </div>

        </section>



        {/* HR Interview Simulation */}

        <section className="md:col-span-4 bg-[#1e1f26] border border-[#00f1fe]/20 shadow-[0_0_15px_rgba(0,241,254,0.05)] rounded-xl p-6 flex flex-col justify-center items-center text-center relative overflow-hidden h-[380px]">

          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#00f1fe]/5 via-[#111319] to-[#111319] opacity-70 pointer-events-none"></div>

         

          <div className="w-14 h-14 rounded-full bg-[#1e1f26] border border-[#00f1fe] flex items-center justify-center mb-4 relative z-10 shadow-lg shadow-[#00f1fe]/20">

            <Mic className="text-[#00f1fe] w-6 h-6 animate-pulse" />

          </div>



          <h2 className="font-display text-sm font-semibold text-white mb-2 relative z-10">HR Simulator</h2>

          <p className="font-sans text-[11px] text-[#d0c5af] mb-5 relative z-10 leading-relaxed max-w-xs">

            Practice conversational behavioral interview scenarios with our real-time text-dialog evaluation engine.

          </p>



          <button

            onClick={() => setShowHrSimulator(true)}

            className="w-full bg-[#00f1fe] text-[#111319] font-bold font-mono text-[10px] uppercase tracking-wider py-3 rounded-lg hover:bg-[#74f5ff] transition-all relative z-10 flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-[#00f1fe]/10"

          >

            <Play className="w-3 h-3 fill-[#111319] text-[#111319]" />

            Start Mock Session

          </button>

        </section>



      </div>



      {/* Selected Company preparation guide dialog */}

      {selectedCompanyIntel && (

        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">

          <div className="glass-card rounded-xl max-w-md w-full p-6 text-left relative bg-[#121620] border border-white/10">

            <h3 className="font-display text-base font-bold text-white mb-2 leading-tight">

              {selectedCompanyIntel.name} Interview Intel Guide

            </h3>

            <span className="font-mono text-[9px] text-[#f2ca50] uppercase font-bold tracking-wider mb-4 block">

              {selectedCompanyIntel.focus}

            </span>



            <p className="font-sans text-xs text-[#d0c5af] leading-relaxed bg-[#1d222e]/60 p-4 rounded-lg border border-white/5 my-4">

              {selectedCompanyIntel.interviewPrepGuide}

            </p>



            <div className="flex justify-end gap-2.5">

              <button

                onClick={() => setSelectedCompanyIntel(null)}

                className="px-4 py-2 bg-[#282a30] hover:bg-[#33343b] rounded text-white font-mono text-[10px] uppercase border border-white/5"

              >

                Close Guide

              </button>

            </div>

          </div>

        </div>

      )}



      {/* HR Simulator Session Dialog popup */}

      {showHrSimulator && (

        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">

          <div className="glass-card rounded-xl max-w-2xl w-full p-6 text-left relative flex flex-col h-[75vh] bg-[#121620] border border-[#00f1fe]/20">

           

            <div className="flex justify-between items-center mb-3 pb-2 border-b border-white/5">

              <h3 className="font-display text-sm font-bold text-white flex items-center gap-2">

                <Volume2 className="text-[#00f1fe] w-4.5 h-4.5 shrink-0" />

                HR Recruiter Simulator Session

              </h3>

              <button

                onClick={() => {

                  setShowHrSimulator(false);

                  setHrTelemetry({ communication: 'Pending', clarity: 'Pending', technicalAccuracy: 'Pending' });

                }}

                className="text-xs text-gray-500 hover:text-white"

              >

                Close

              </button>

            </div>



            <div className="grid grid-cols-3 gap-2 py-2 bg-[#0c0e14] px-4 rounded-lg border border-white/5 mb-3 text-center">

              <div>

                <span className="text-[8px] font-mono uppercase text-gray-500 block">Behavioral Code</span>

                <span className="text-xs font-bold text-[#f2ca50]">{hrTelemetry.communication || 'Awaiting Response'}</span>

              </div>

              <div>

                <span className="text-[8px] font-mono uppercase text-gray-500 block">Clarity Score</span>

                <span className="text-xs font-bold text-[#00f1fe]">{hrTelemetry.clarity || 'Awaiting Response'}</span>

              </div>

              <div>

                <span className="text-[8px] font-mono uppercase text-gray-500 block">Conflict Resolution</span>

                <span className="text-xs font-bold text-emerald-400">{hrTelemetry.problemSolving || 'Awaiting Response'}</span>

              </div>

            </div>



            <div className="flex-1 overflow-y-auto space-y-3.5 pr-1 my-2">

              {hrMessages.map((msg) => (

                <div

                  key={msg.id}

                  className={`flex flex-col max-w-[85%] ${

                    msg.sender === 'user' ? 'self-end items-end ml-auto' : 'self-start items-start mr-auto'

                  }`}

                >

                  <p className={`p-3 rounded-lg text-xs leading-relaxed whitespace-pre-wrap ${

                    msg.sender === 'user'

                      ? 'bg-[#282a30] text-white border border-white/5'

                      : 'bg-[#1e1f26] text-gray-300 border border-[#00f1fe]/10'

                  }`}>

                    {msg.text}

                  </p>

                </div>

              ))}



              {isHrResponding && (

                <div className="self-start flex items-center gap-2 text-xs text-[#00f1fe] font-sans">

                  <Loader2 className="w-3.5 h-3.5 animate-spin" />

                  <span>Senior HR Evaluator is grading and drafting follow-up questions...</span>

                </div>

              )}

            </div>



            <div className="flex gap-2 pt-3 border-t border-white/5">

              <input

                type="text"

                value={hrInput}

                onChange={(e) => setHrInput(e.target.value)}

                onKeyDown={(e) => e.key === 'Enter' && handleSendHrResponse()}

                placeholder="Compose your spoken behavioral answer here (STAR model structure is recommended)..."

                className="flex-1 bg-[#0c0e14] border border-white/10 rounded px-3 py-2 text-xs text-white focus:border-[#00f1fe] focus:outline-none"

              />

             

              <button

                onClick={handleSendHrResponse}

                disabled={isHrResponding}

                className="px-4 py-2 bg-[#00f1fe] text-[#111319] disabled:bg-[#00f1fe]/50 font-bold hover:bg-[#74f5ff] rounded text-xs transition-colors"

              >

                Respond

              </button>

            </div>

          </div>

        </div>

      )}

    </div>

  );

} 

