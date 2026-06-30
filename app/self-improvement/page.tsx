"use client";

import React, { useState } from 'react';
import { 
  CheckSquare, 
  Square, 
  Flame, 
  Plus, 
  Trash2, 
  Battery, 
  Clock,
  Zap,
  Target,
  Calendar,
  Sparkles,
  Trophy
} from 'lucide-react';

// --- INTERFACES (Keeps TypeScript Bug-Free) ---
interface DailyProtocolGoal {
  id: string;
  title: string;
  duration: string;
  xp: number;
  completed: boolean;
  priority: 'High Priority' | 'Medium Priority' | 'Low Priority';
}

export default function SelfImprovement() {
  // Goal listing states
  const [goals, setGoals] = useState<DailyProtocolGoal[]>([
    {
      id: 'g1',
      title: 'Revise DBMS normalization forms',
      duration: '50 Min',
      xp: 50,
      completed: true,
      priority: 'High Priority'
    },
    {
      id: 'g2',
      title: 'Solve 5 Aptitude Questions (Quantitative)',
      duration: '45 Min',
      xp: 80,
      completed: false,
      priority: 'High Priority'
    },
    {
      id: 'g3',
      title: 'Update Resume with new AWS metrics',
      duration: '60 Min',
      xp: 125,
      completed: false,
      priority: 'Medium Priority'
    },
    {
      id: 'g4',
      title: 'Practice 2 Behavioral HR Questions',
      duration: '30 Min',
      xp: 45,
      completed: false,
      priority: 'Low Priority'
    }
  ]);

  // Dynamic inputs
  const [newGoalTitle, setNewGoalTitle] = useState<string>('');
  const [newGoalDuration, setNewGoalDuration] = useState<string>('30 Min');
  const [newGoalXp, setNewGoalXp] = useState<number>(50);
  const [newGoalPriority, setNewGoalPriority] = useState<'High Priority' | 'Medium Priority' | 'Low Priority'>('Medium Priority');

  // Stats Metrics states
  const [streak, setStreak] = useState<number>(14);
  const [totalXp, setTotalXp] = useState<number>(2450);

  // Motivational Tip
  const [dailyTip] = useState<string>("Use the Pomodoro Technique: 25 minutes of intense focus followed by a 5-minute break. Consistency over intensity.");

  // Add goals function
  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoalTitle.trim()) return;

    const newGoal: DailyProtocolGoal = {
      id: `g-${Date.now()}`,
      title: newGoalTitle.trim(),
      duration: newGoalDuration,
      xp: newGoalXp,
      completed: false,
      priority: newGoalPriority
    };

    setGoals(prev => [...prev, newGoal]);
    setNewGoalTitle('');
  };

  const handleToggleGoal = (id: string) => {
    setGoals(prev => prev.map(g => {
      if (g.id === id) {
        const nextCompleted = !g.completed;
        setTotalXp(x => nextCompleted ? x + g.xp : x - g.xp);
        return { ...g, completed: nextCompleted };
      }
      return g;
    }));
  };

  const handleDeleteGoal = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const targetGoal = goals.find(g => g.id === id);
    if (!targetGoal) return;
    
    if (targetGoal.completed) {
      setTotalXp(x => x - targetGoal.xp);
    }
    setGoals(prev => prev.filter(g => g.id !== id));
  };

  const totalCount = goals.length;
  const completedCount = goals.filter(g => g.completed).length;
  const studyProgress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  
  // Placement/Habit trackers tied loosely to completion for gamification feel
  const placementProgress = completedCount > 1 ? 85 : completedCount > 0 ? 55 : 30;
  const consistencyScore = completedCount > 2 ? 92 : completedCount > 0 ? 78 : 45;

  return (
    <div className="flex flex-col gap-8 w-full p-8 bg-[#0a0a0a] min-h-screen">
      
      {/* Strict Branding Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-2 max-w-7xl mx-auto w-full">
        <div>
          <h2 className="font-display text-4xl font-black tracking-tight text-white mb-0 uppercase">SELF-IMPROVEMENT</h2>
          <p className="font-sans text-sm font-bold tracking-widest text-[#f2ca50] uppercase mt-1">LORD AI</p>
          <p className="font-sans text-sm text-[#d0c5af] max-w-xl leading-relaxed mt-4">
            Uncompromised execution. Track daily study modules, manage time, and build career-focused consistency.
          </p>
        </div>
        
        <div className="flex gap-4">
          <div className="bg-[#1e1f26]/60 border border-[#f2ca50]/10 p-3 rounded-lg flex items-center gap-3 shadow-lg">
            <div className="w-10 h-10 rounded-full bg-[#3c2f00]/30 border border-[#f2ca50]/25 flex items-center justify-center">
              <Flame className="w-5 h-5 text-[#f2ca50]" />
            </div>
            <div>
              <span className="text-[9px] font-mono text-gray-500 uppercase block">Active Streak</span>
              <span className="text-sm font-display font-bold text-white pr-2">{streak} Days Consistent</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Core Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start max-w-7xl mx-auto w-full">
        
        {/* Left pane: Daily Protocol Checklist (Column span 8) */}
        <section className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Motivation & Productivity Widget */}
          <div className="glass-card bg-[#111319] border border-[#00f1fe]/20 shadow-[0_0_15px_rgba(0,241,254,0.05)] rounded-xl p-5 flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-[#00f1fe]/10 flex items-center justify-center shrink-0 border border-[#00f1fe]/30">
              <Sparkles className="w-5 h-5 text-[#00f1fe]" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white mb-1 font-display">Daily Productivity AI Tip</h4>
              <p className="text-xs text-[#d0c5af] leading-relaxed font-sans">{dailyTip}</p>
            </div>
          </div>

          {/* Daily Goals */}
          <div className="glass-card bg-[#111319] border border-white/5 rounded-xl p-6">
            <div className="flex justify-between items-center mb-5 pb-3 border-b border-white/5">
              <h3 className="font-display text-base font-semibold text-white flex items-center gap-2.5">
                <Target className="text-[#f2ca50] w-5 h-5" />
                Today's Goals
              </h3>
              <span className="font-mono text-[10px] text-[#f2ca50] bg-[#f2ca50]/10 px-2.5 py-1 rounded-full font-bold border border-[#f2ca50]/20">
                Level 24 Candidate • {totalXp} XP
              </span>
            </div>

            <div className="space-y-3 mb-5 max-h-[350px] overflow-y-auto pr-1">
              {goals.map((item) => (
                <div 
                  key={item.id}
                  onClick={() => handleToggleGoal(item.id)}
                  className={`group flex items-center justify-between p-3.5 rounded-lg border cursor-pointer select-none transition-all ${
                    item.completed 
                      ? 'bg-[#191b22]/30 border-[#f2ca50]/20 opacity-65'
                      : 'bg-[#1e1f26]/50 border-white/5 hover:border-[#f2ca50]/20'
                  }`}
                >
                  <div className="flex items-center gap-3.5 flex-1 pr-4">
                    {item.completed ? (
                      <CheckSquare className="w-5 h-5 text-[#f2ca50] shrink-0" />
                    ) : (
                      <Square className="w-5 h-5 text-gray-600 shrink-0 group-hover:text-[#f2ca50]" />
                    )}
                    
                    <div className="text-left font-sans text-xs">
                      <p className={`font-medium ${item.completed ? 'line-through text-gray-500' : 'text-[#e2e2eb]'}`}>
                        {item.title}
                      </p>
                      <span className="text-[10px] font-mono text-gray-500 mt-1 flex items-center gap-1 uppercase">
                        <Clock className="w-3 h-3" /> {item.duration}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5">
                    <span className={`font-mono text-[9px] px-2 py-0.5 rounded font-bold uppercase ${
                      item.priority === 'High Priority'
                        ? 'bg-red-400/5 text-red-400 border border-red-500/10'
                        : item.priority === 'Medium Priority'
                        ? 'bg-amber-400/5 text-amber-400 border border-amber-500/10'
                        : 'bg-gray-500/5 text-gray-400 border border-white/5'
                    }`}>
                      {item.priority}
                    </span>

                    <span className="font-mono text-xs text-[#f2ca50] font-bold">+{item.xp} XP</span>
                    
                    <button 
                      onClick={(e) => handleDeleteGoal(item.id, e)}
                      className="p-1 rounded md:opacity-0 group-hover:opacity-100 text-gray-600 hover:text-red-400 hover:bg-[#282a30] transition-all"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleAddGoal} className="mt-4 pt-4 border-t border-white/5 flex flex-col sm:flex-row gap-3">
              <input 
                type="text" 
                placeholder="Add a new study or placement goal..."
                value={newGoalTitle}
                onChange={(e) => setNewGoalTitle(e.target.value)}
                className="flex-1 bg-[#0c0e14] border border-white/10 rounded px-3 py-2 text-xs text-white focus:border-[#f2ca50] outline-none"
              />

              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={newGoalDuration}
                  onChange={(e) => setNewGoalDuration(e.target.value)}
                  className="w-16 bg-[#0c0e14] border border-white/10 rounded text-center py-2 text-xs text-white uppercase focus:border-[#f2ca50] outline-none font-mono"
                />

                <select 
                  value={newGoalPriority}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setNewGoalPriority(e.target.value as any)}
                  className="bg-[#0c0e14] border border-white/10 rounded text-xs text-gray-400 px-2 py-2 focus:outline-none"
                >
                  <option value="High Priority">High</option>
                  <option value="Medium Priority">Medium</option>
                  <option value="Low Priority">Low</option>
                </select>

                <button 
                  type="submit"
                  className="px-4.5 bg-[#f2ca50] hover:bg-[#ffe088] text-[#111319] font-bold text-xs rounded transition-transform active:scale-95 flex items-center gap-1 shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" /> Add
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* Right pane: Discipline Rings & Study Planner (Column span 4) */}
        <section className="lg:col-span-4 flex flex-col gap-6">
          
          <div className="glass-card bg-[#111319] border border-white/5 rounded-xl p-6 text-center flex flex-col items-center justify-center relative overflow-hidden h-[330px]">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#f2ca50]/5 rounded-full blur-3xl"></div>
            
            <h3 className="font-display text-sm font-semibold text-white mb-6 w-full text-left flex items-center gap-2">
              <Trophy className="w-4 h-4 text-[#f2ca50]" />
              Progress Tracker
            </h3>

            <div className="relative w-40 h-40 flex items-center justify-center mb-6">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" fill="transparent" r="40" stroke="#1c1d25" strokeWidth="6" />
                <circle 
                  className="transition-all duration-700"
                  cx="50" cy="50" fill="transparent" r="40" stroke="#f2ca50" 
                  strokeDasharray="251.2" strokeDashoffset={251.2 - (251.2 * studyProgress) / 100} 
                  strokeWidth="6" strokeLinecap="round"
                />

                <circle cx="50" cy="50" fill="transparent" r="30" stroke="#1c1d25" strokeWidth="6" />
                <circle 
                  className="transition-all duration-700"
                  cx="50" cy="50" fill="transparent" r="30" stroke="#00f1fe" 
                  strokeDasharray="188.4" strokeDashoffset={188.4 - (188.4 * placementProgress) / 100} 
                  strokeWidth="6" strokeLinecap="round"
                />

                <circle cx="50" cy="50" fill="transparent" r="20" stroke="#1c1d25" strokeWidth="6" />
                <circle 
                  className="transition-all duration-700"
                  cx="50" cy="50" fill="transparent" r="20" stroke="#b19eff" 
                  strokeDasharray="125.6" strokeDashoffset={125.6 - (125.6 * consistencyScore) / 100} 
                  strokeWidth="6" strokeLinecap="round"
                />
              </svg>
              
              <div className="absolute flex flex-col items-center">
                <span className="font-display text-4xl font-bold text-white">
                  {studyProgress}<span className="text-sm font-normal text-gray-500">%</span>
                </span>
              </div>
            </div>

            <div className="w-full grid grid-cols-3 gap-2 border-t border-white/5 pt-4">
              <div className="text-center">
                <span className="inline-block w-2 bg-[#f2ca50] rounded-full h-2 mr-1"></span>
                <span className="font-mono text-[8.5px] uppercase text-gray-500 block">Study</span>
                <span className="text-xs font-semibold text-white">{studyProgress}%</span>
              </div>
              <div className="text-center">
                <span className="inline-block w-2 bg-[#00f1fe] rounded-full h-2 mr-1"></span>
                <span className="font-mono text-[8.5px] uppercase text-gray-500 block">Placement</span>
                <span className="text-xs font-semibold text-white">{placementProgress}%</span>
              </div>
              <div className="text-center">
                <span className="inline-block w-2 bg-[#b19eff] rounded-full h-2 mr-1"></span>
                <span className="font-mono text-[8.5px] uppercase text-gray-500 block font-mono">Discipline</span>
                <span className="text-xs font-semibold text-white">{consistencyScore}%</span>
              </div>
            </div>
          </div>

          {/* AI Study Planner Outline */}
          <div className="glass-card bg-[#111319] border border-white/5 rounded-xl p-6">
            <h3 className="font-display text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#f2ca50]" />
              Smart Study Planner
            </h3>
            
            <div className="space-y-4">
              <div className="bg-[#1e1f26] border border-white/5 rounded-lg p-3">
                <h4 className="font-mono text-[10px] text-gray-400 uppercase mb-2">Tomorrow's Routine</h4>
                <ul className="text-xs text-[#e2e2eb] space-y-2 font-sans list-disc pl-4">
                  <li>OS Deadlock Revision</li>
                  <li>Draft LinkedIn About Section</li>
                  <li>Mock Interview (HR)</li>
                </ul>
              </div>
              <button className="w-full py-2 bg-[#282a30] hover:bg-[#33343b] text-white border border-white/5 rounded-lg font-mono text-[10px] uppercase transition-colors tracking-wide">
                Modify Schedule
              </button>
            </div>
          </div>

        </section>
      </div>
    </div>
  );
}