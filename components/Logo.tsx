import React from 'react';

export default function Logo({ className = "w-11 h-11" }: { className?: string }) {
  return (
    <div className="flex items-center gap-3.5 select-none group">
      
      {/* SVG Icon Logo (The Crown & AI Tech Node) */}
      <div className={`relative flex items-center justify-center ${className} transition-transform group-hover:scale-105`}>
        {/* Divine Gold Glow Effect */}
        <div className="absolute inset-0 bg-[#f2ca50]/25 rounded-full blur-md transition-opacity group-hover:opacity-100 opacity-70"></div>
        
        <svg 
          viewBox="0 0 100 100" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="relative z-10 w-full h-full drop-shadow-[0_0_10px_rgba(242,202,80,0.6)]"
        >
          {/* Main Shield / Crown Outline (Representing Samarpan/Surrender) */}
          <path 
            d="M50 15L85 30V55C85 75 69 90 50 95C31 90 15 75 15 55V30L50 15Z" 
            stroke="#f2ca50" 
            strokeWidth="5" 
            strokeLinejoin="round"
          />
          
          {/* Inner Tech Node (Representing the LORD AI Engine) */}
          <path 
            d="M50 35L65 45V65L50 75L35 65V45L50 35Z" 
            fill="#111319" 
            stroke="#00f1fe" 
            strokeWidth="3.5" 
            strokeLinejoin="round"
          />
          
          {/* Neural Links / Connections */}
          <circle cx="50" cy="55" r="4.5" fill="#f2ca50" />
          <line x1="50" y1="35" x2="50" y2="50.5" stroke="#00f1fe" strokeWidth="2.5" />
          <line x1="35" y1="65" x2="46.5" y2="57.5" stroke="#00f1fe" strokeWidth="2.5" />
          <line x1="65" y1="65" x2="53.5" y2="57.5" stroke="#00f1fe" strokeWidth="2.5" />
        </svg>
      </div>

      {/* Typography Hierarchy */}
      <div className="flex flex-col justify-center text-left">
        {/* Parent Company Eyebrow Text */}
        <span className="font-mono text-[8px] font-bold text-[#f2ca50] tracking-[0.4em] uppercase leading-none mb-1.5 opacity-90">
          A Samarpan Company
        </span>
        
        {/* Flagship Engine Title */}
        <h1 className="font-display text-2xl font-black text-white tracking-widest uppercase leading-none">
          LORD <span className="text-[#00f1fe] drop-shadow-[0_0_8px_rgba(0,241,254,0.4)]">AI</span>
        </h1>
      </div>
      
    </div>
  );
}