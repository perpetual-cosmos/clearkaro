"use client";

import { Star, CheckCircle2, Award, UserCheck, ShieldCheck } from "lucide-react";

export default function TutorMatchVector() {
  return (
    <div className="w-full h-full flex flex-col justify-between p-4 bg-ink/90 border border-gold/30 rounded-2xl relative overflow-hidden select-none">
      {/* Background Radar Rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-gold/10 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border border-gold/20 pointer-events-none" />

      {/* Header Badge */}
      <div className="flex items-center justify-between border-b border-brand-border/60 pb-2">
        <span className="text-[10px] font-mono text-gold uppercase tracking-widest flex items-center gap-1">
          <ShieldCheck size={12} /> AI Tutor Matching
        </span>
        <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[9px] font-mono border border-emerald-500/30">
          99.4% Match
        </span>
      </div>

      {/* Profile Card */}
      <div className="my-2 bg-ink-surface border border-gold/40 rounded-xl p-3 text-center relative z-10">
        <div className="relative inline-block mb-2">
          <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-gold to-gold-light text-ink font-display font-black text-xl flex items-center justify-center mx-auto shadow-md ring-4 ring-gold/20">
            AK
          </div>
          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-gold rounded-full flex items-center justify-center text-ink">
            <CheckCircle2 size={12} />
          </div>
        </div>

        <h4 className="font-bold text-sm text-primary">Aman Kumar</h4>
        <span className="text-[11px] font-mono text-gold block mb-2">Registered Institute Mentor • 7+ Yrs Exp</span>

        {/* Ratings */}
        <div className="flex items-center justify-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={12} className="text-gold fill-gold" />
          ))}
          <span className="text-[10px] font-mono font-bold text-primary ml-1">4.95 (140+ Reviews)</span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap justify-center gap-1 text-[9px] font-mono">
          <span className="px-2 py-0.5 rounded bg-gold/10 text-gold border border-gold/20">CBSE / ICSE</span>
          <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">Maths</span>
          <span className="px-2 py-0.5 rounded bg-purple-500/10 text-purple-400 border border-purple-500/20">Physics</span>
        </div>
      </div>

      {/* Footer verified note */}
      <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono text-muted-text">
        <Award size={12} className="text-gold" />
        <span>Strict 5-Stage Verification Passed</span>
      </div>
    </div>
  );
}
