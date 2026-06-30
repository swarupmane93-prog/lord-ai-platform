"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  BarChart2, 
  FileText, 
  Briefcase, 
  GraduationCap, 
  Sparkles, 
  Settings, 
  HelpCircle, 
  ChevronRight,
  X
} from 'lucide-react';

export default function Sidebar() {
  const pathname = usePathname();
  const [visibleCount, setVisibleCount] = useState(0);

  // Typing animation for the logo
  useEffect(() => {
    const timer = setInterval(() => {
      setVisibleCount(prev => (prev < 8 ? prev + 1 : prev));
    }, 100);
    return () => clearInterval(timer);
  }, []);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart2, href: '/' },
    { id: 'resume', label: 'Resume Assistant', icon: FileText, href: '/resume-assistant' },
    { id: 'placement', label: 'Placement Assistant', icon: Briefcase, href: '/placement-assistant' },
    { id: 'student', label: 'Student Assistant', icon: GraduationCap, href: '/student-assistant' },
    { id: 'discipline', label: 'Self-Improvement', icon: Sparkles, href: '/self-improvement' },
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 bg-[#0A0A0A]/95 border-r border-white/10 h-screen p-6">
      {/* Brand Header */}
      <div className="mb-10 p-1">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full border border-[#f2ca50]/50 bg-[#141414] flex items-center justify-center shadow-lg">
            <GraduationCap className="text-[#f2ca50] w-5 h-5" />
          </div>
          <div>
            <h1 className="font-display text-lg font-light tracking-widest text-[#F2F2F2] flex items-center h-7 select-none">
              {visibleCount >= 1 && 'L'}
              {visibleCount >= 2 && <span className="text-[#f2ca50] font-bold italic">O</span>}
              {visibleCount >= 3 && 'R'}
              {visibleCount >= 4 && 'D'}
              {visibleCount >= 6 && <span className="font-bold">E</span>}
              {visibleCount >= 7 && <span className="font-bold">D</span>}
              {visibleCount >= 8 && <span className="font-bold">U</span>}
            </h1>
            <p className="font-sans text-[8px] uppercase font-bold tracking-[0.25em] text-[#f2ca50]/80 mt-0.5">Academic Excellence</p>
          </div>
        </div>
      </div>

      {/* Main Core Menu Links */}
      <div className="flex-grow flex flex-col gap-2">
        <p className="text-[9px] text-[#f2ca50] uppercase tracking-[0.3em] font-bold px-3 mb-3 font-mono">Workspace Modules</p>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.id}
              href={item.href}
              className={`w-full flex items-center justify-between px-3.5 py-3 rounded-md transition-all ${
                isActive 
                  ? 'bg-white/5 text-[#f2ca50] border-r-4 border-[#f2ca50] font-medium' 
                  : 'text-white/60 hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#f2ca50]' : 'text-white/40'}`} />
                <span className="font-sans text-xs uppercase tracking-wider font-semibold">{item.label}</span>
              </div>
              {isActive && <ChevronRight className="w-4 h-4 text-[#f2ca50]" />}
            </Link>
          );
        })}
      </div>

      {/* Footer System Blocks */}
      <div className="mt-auto pt-6 border-t border-white/10 flex flex-col gap-4">
        <div className="p-4 bg-[#141414] border border-[#f2ca50]/20 rounded-md text-center">
          <span className="font-mono text-[9px] text-white/50 block mb-3 font-medium uppercase tracking-[0.2em]">LORD EDU AI Core</span>
          <button className="w-full py-2.5 bg-[#f2ca50] hover:bg-[#e6ba39] text-[#111319] font-bold text-[10px] uppercase tracking-[0.2em] rounded-full transition-all">
            Upgrade to Elite
          </button>
        </div>
        <Link href="/settings" className="flex items-center gap-3 px-3.5 py-2.5 rounded-md text-xs uppercase text-white/60 hover:text-white hover:bg-white/[0.03]">
          <Settings className="w-4 h-4" /> Settings
        </Link>
        <Link href="/support" className="flex items-center gap-3 px-3.5 py-2.5 rounded-md text-xs uppercase text-white/60 hover:text-white hover:bg-white/[0.03]">
          <HelpCircle className="w-4 h-4" /> Support
        </Link>
      </div>
    </aside>
  );
}