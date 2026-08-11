"use client";

import { TrendingUp, Trophy, GraduationCap, Award } from "lucide-react";

export default function LearningGrowthVector() {
  return (
    <div className="w-full h-full flex flex-col justify-between p-4 bg-ink/90 border border-gold/30 rounded-2xl relative overflow-hidden select-none">
      {/* Top Banner */}
      <div className="flex items-center justify-between border-b border-brand-border/60 pb-2">
        <span className="text-[10px] font-mono text-gold uppercase tracking-widest flex items-center gap-1">
          <TrendingUp size={12} /> Grade Improvement
        </span>
        <span className="px-2 py-0.5 rounded bg-gold/10 text-gold text-[9px] font-mono font-bold border border-gold/30">
          +16% Score Boost
        </span>
      </div>

      {/* Growth Graph Visual */}
      <div className="my-3 relative">
        <div className="flex items-baseline justify-between mb-1">
          <span className="text-[10px] font-mono text-muted-text">Initial: 82%</span>
          <span className="text-xs font-mono font-bold text-gold flex items-center gap-1">
            Target: 98% A+ <Trophy size={12} />
          </span>
        </div>

        {/* Dynamic Curved Vector SVG Line */}
        <div className="h-20 w-full relative">
          <svg className="w-full h-full overflow-visible" viewBox="0 0 200 70">
            <defs>
              <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8B6914" stopOpacity="0.4" />
                <stop offset="50%" stopColor="#D4AF37" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#F5D06B" stopOpacity="1" />
              </linearGradient>
              <linearGradient id="areaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M 10,55 Q 60,50 100,30 T 190,10"
              fill="none"
              stroke="url(#goldGrad)"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M 10,55 Q 60,50 100,30 T 190,10 L 190,70 L 10,70 Z"
              fill="url(#areaGrad)"
            />
            <circle cx="10" cy="55" r="4" fill="#8B6914" />
            <circle cx="100" cy="30" r="4" fill="#D4AF37" />
            <circle cx="190" cy="10" r="5" fill="#F5D06B" className="animate-pulse" />
          </svg>
        </div>
      </div>

      {/* Graduation Cap & Certificate Badge */}
      <div className="flex items-center justify-between p-2.5 rounded-xl bg-ink-surface border border-gold/30">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gold/20 flex items-center justify-center text-gold">
            <GraduationCap size={18} />
          </div>
          <div className="text-left">
            <span className="text-xs font-bold text-primary block">Board Exam Ready</span>
            <span className="text-[9px] font-mono text-gold">100% Concept Mastery</span>
          </div>
        </div>
        <div className="w-6 h-6 rounded-full bg-gold/10 flex items-center justify-center text-gold">
          <Award size={14} />
        </div>
      </div>
    </div>
  );
}
