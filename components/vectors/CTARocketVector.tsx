"use client";

import { motion } from "framer-motion";
import { Rocket, Target, Award, Sparkles, Star, CheckCircle2 } from "lucide-react";

export default function CTARocketVector() {
  return (
    <div className="relative w-full max-w-[420px] aspect-square mx-auto p-6 bg-ink-card/90 border border-gold/40 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-xl flex flex-col justify-between select-none overflow-hidden">
      
      {/* Dynamic Background Glow */}
      <div className="absolute top-1/3 left-1/3 w-64 h-64 bg-gold/15 blur-3xl pointer-events-none" />

      {/* Header Badge */}
      <div className="flex items-center justify-between border-b border-brand-border/60 pb-3 relative z-10">
        <div className="flex items-center gap-2 text-gold font-bold text-xs">
          <Sparkles size={16} />
          <span>Academic Excellence Rocket</span>
        </div>
        <span className="px-2.5 py-0.5 rounded-full bg-gold/10 text-gold text-[10px] font-mono border border-gold/30 font-bold">
          #1 TUITION CLASS
        </span>
      </div>

      {/* Center Animated Rocket Visual */}
      <div className="relative my-auto flex flex-col items-center justify-center text-center z-10">
        
        {/* Rocket Circle Badge */}
        <motion.div
          animate={{ y: [-6, 6, -6] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="relative mb-4"
        >
          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-gold/30 via-gold/10 to-transparent border-2 border-gold flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.4)] relative">
            <Rocket size={48} className="text-gold transform -rotate-45" />
            <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-gold text-ink flex items-center justify-center font-bold text-xs shadow-md">
              <Star size={14} className="fill-ink" />
            </div>
          </div>
        </motion.div>

        <h3 className="text-2xl font-bold text-primary mb-1">Accelerate Your Learning</h3>
        <p className="text-xs font-mono text-gold mb-3">From Doubt Clearing to Top Exam Ranks</p>

        {/* Feature Badges Grid */}
        <div className="grid grid-cols-2 gap-2 w-full max-w-xs text-[11px] font-mono">
          <div className="p-2 rounded-xl bg-ink-surface border border-gold/30 flex items-center gap-1.5 text-primary">
            <CheckCircle2 size={14} className="text-gold" />
            <span>1-on-1 Focused</span>
          </div>
          <div className="p-2 rounded-xl bg-ink-surface border border-gold/30 flex items-center gap-1.5 text-primary">
            <Target size={14} className="text-gold" />
            <span>Goal-Oriented</span>
          </div>
        </div>

      </div>

      {/* Footer Trust Note */}
      <div className="pt-3 border-t border-brand-border/60 flex items-center justify-between text-[10px] font-mono text-muted-text relative z-10">
        <span className="flex items-center gap-1 text-gold">
          <Award size={12} /> Rated 4.9/5 by 1,000+ Parents
        </span>
        <span>Cancel Anytime</span>
      </div>

    </div>
  );
}
