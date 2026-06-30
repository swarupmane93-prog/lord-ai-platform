"use client";

import React from 'react';
import Link from 'next/link';
import { FileText, Briefcase, TrendingUp, ArrowRight } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="flex flex-col gap-8 w-full p-8 text-gray-200">
      
      {/* Index Card */}
      <div className="bg-zinc-900/90 backdrop-blur-xl p-8 border border-zinc-800 rounded-2xl shadow-2xl">
        <h3 className="text-yellow-500 font-bold uppercase tracking-widest mb-6 flex items-center gap-3">
          <TrendingUp size={20} /> PLACEMENT READINESS INDEX
        </h3>
        <div className="grid grid-cols-3 gap-6">
          <div className="bg-zinc-950 p-5 rounded-xl border border-zinc-800 shadow-inner">
            <p className="text-sm text-gray-400 mb-2 font-medium">Placement Readiness</p>
            <p className="text-yellow-500 font-bold text-3xl">68%</p>
          </div>
          <div className="bg-zinc-950 p-5 rounded-xl border border-zinc-800 shadow-inner">
            <p className="text-sm text-gray-400 mb-2 font-medium">Resume Strength</p>
            <p className="text-yellow-500 font-bold text-3xl">82%</p>
          </div>
          <div className="bg-zinc-950 p-5 rounded-xl border border-zinc-800 shadow-inner">
            <p className="text-sm text-gray-400 mb-2 font-medium">Interview Confidence</p>
            <p className="text-yellow-500 font-bold text-3xl">61%</p>
          </div>
        </div>
      </div>

      {/* Module Grid */}
      <div className="grid grid-cols-2 gap-6">
        <ModuleCard 
          title="RESUME ASSISTANT" 
          desc="Grade your CV against recruiters' standards. Build metric-heavy experience blocks and generate instant ATS-optimized bullet points." 
          icon={<FileText size={24} />} 
          href="/resume-assistant" 
        />
        <ModuleCard 
          title="PLACEMENT ASSISTANT" 
          desc="Launch interactive HR simulator interviews and study comprehensive domain prep guides. Grade behavioral responses." 
          icon={<Briefcase size={24} />} 
          href="/placement-assistant" 
        />
      </div>
    </div>
  );
}

function ModuleCard({ title, desc, icon, href }: { title: string, desc: string, icon: React.ReactNode, href: string }) {
  return (
    <div className="bg-zinc-900/90 backdrop-blur-xl p-6 border border-zinc-800 rounded-2xl flex flex-col justify-between hover:border-yellow-500/50 transition-all shadow-xl group">
      <div>
        <div className="text-yellow-500 mb-5 bg-yellow-500/10 w-14 h-14 flex items-center justify-center rounded-xl border border-yellow-500/20">
            {icon}
        </div>
        <h4 className="text-white font-bold uppercase tracking-wider group-hover:text-yellow-500 transition-colors text-lg">{title}</h4>
        <p className="text-sm text-gray-400 mt-3 leading-relaxed">{desc}</p>
      </div>
      <Link href={href} className="text-yellow-500 text-xs font-bold mt-8 flex items-center gap-2 hover:underline tracking-widest uppercase bg-zinc-950 w-max px-5 py-2.5 rounded-full border border-zinc-800 hover:bg-yellow-500 hover:text-black transition-all">
        Enter Module <ArrowRight size={16} />
      </Link>
    </div>
  );
}