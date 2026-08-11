"use client";

import { motion } from "framer-motion";
import { Video, Mic, Share2, Settings, CheckCircle2, Sparkles, Code2, BookOpen, Star } from "lucide-react";

export default function HeroClassroomVector() {
  return (
    <div className="relative w-full max-w-[560px] mx-auto select-none">
      {/* Glow Backlight */}
      <div className="absolute inset-0 bg-gradient-to-tr from-gold/20 via-gold/10 to-transparent rounded-3xl blur-2xl pointer-events-none" />

      {/* Main Container Card */}
      <div className="relative bg-ink-card/90 border border-gold/30 rounded-3xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-xl overflow-hidden">
        
        {/* Header Bar of Virtual Classroom */}
        <div className="flex items-center justify-between border-b border-brand-border/60 pb-4 mb-5">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
            <span className="text-xs font-mono font-bold text-muted-text ml-2">ClearKaro Virtual Board v2.4</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>LIVE 1-ON-1</span>
          </div>
        </div>

        {/* Content Grid: Whiteboard & Code */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 mb-5">
          
          {/* Whiteboard / Canvas Side */}
          <div className="sm:col-span-7 bg-ink-surface/90 border border-brand-border/60 rounded-2xl p-4 relative overflow-hidden flex flex-col justify-between min-h-[220px]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-mono text-gold uppercase tracking-wider flex items-center gap-1">
                <BookOpen size={12} /> Interactive Whiteboard
              </span>
              <span className="text-[10px] font-mono text-muted-text">Maths • Class 10</span>
            </div>

            {/* Simulated Hand-drawn Vector Math Formulas */}
            <div className="my-2 space-y-2">
              <div className="font-mono text-sm text-gold-light flex items-center gap-2">
                <span className="text-gold font-bold">f(x) =</span>
                <span className="bg-gold/10 px-2 py-0.5 rounded border border-gold/20 text-xs">∫ √(a² + b²) dx</span>
              </div>
              <div className="font-mono text-xs text-primary/90 pl-4 border-l-2 border-gold/40">
                x = (-b ± √(b² - 4ac)) / 2a
              </div>
              <div className="flex items-center gap-3 text-xs text-muted-text font-mono pt-1">
                <span className="text-gold">Pythagoras:</span>
                <span>a² + b² = c²</span>
              </div>
            </div>

            {/* Toolbar icons */}
            <div className="flex items-center gap-2 pt-2 border-t border-brand-border/40">
              <div className="w-6 h-6 rounded bg-gold/20 flex items-center justify-center text-gold text-xs font-bold">✎</div>
              <div className="w-6 h-6 rounded bg-ink-card flex items-center justify-center text-muted-text text-xs">📐</div>
              <div className="w-6 h-6 rounded bg-ink-card flex items-center justify-center text-muted-text text-xs">📊</div>
              <span className="text-[10px] font-mono text-muted-text ml-auto">Sync Active</span>
            </div>
          </div>

          {/* Code Editor Side */}
          <div className="sm:col-span-5 bg-ink/90 border border-brand-border/60 rounded-2xl p-4 flex flex-col justify-between min-h-[220px]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-mono text-blue-400 uppercase tracking-wider flex items-center gap-1">
                <Code2 size={12} /> Live Code
              </span>
              <span className="text-[9px] font-mono text-emerald-400">Python 3</span>
            </div>

            <div className="font-mono text-xs space-y-1 my-1 text-left">
              <div className="text-purple-400">def <span className="text-blue-300">solve_problem</span>(x):</div>
              <div className="pl-4 text-emerald-300"># 1-on-1 Guidance</div>
              <div className="pl-4 text-primary">result = x * 2 + 5</div>
              <div className="pl-4 text-gold">return <span className="text-primary">result</span></div>
              <div className="text-muted-text pt-1">print(solve_problem(10))</div>
            </div>

            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded px-2 py-1 text-[10px] font-mono text-emerald-400">
              &gt; Output: 25 (Passed)
            </div>
          </div>
        </div>

        {/* Video Nodes Bar */}
        <div className="grid grid-cols-2 gap-4">
          
          {/* Teacher Node */}
          <div className="bg-ink-surface/80 border border-gold/40 rounded-2xl p-3 flex items-center gap-3">
            <div className="relative">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-gold to-gold-light text-ink font-display font-black text-base flex items-center justify-center shadow-md">
                ER
              </div>
              <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-ink flex items-center justify-center text-[8px] text-white">✓</span>
            </div>
            <div className="text-left overflow-hidden">
              <div className="flex items-center gap-1">
                <span className="text-xs font-bold text-primary truncate">Dr. Evelyn R.</span>
              </div>
              <span className="text-[10px] font-mono text-gold block">Senior Mentor • Math Expert</span>
              <div className="flex items-center gap-2 mt-1">
                <Mic size={10} className="text-emerald-400" />
                <Video size={10} className="text-emerald-400" />
                <span className="text-[9px] font-mono text-muted-text">HD 60fps</span>
              </div>
            </div>
          </div>

          {/* Student Node */}
          <div className="bg-ink-surface/80 border border-brand-border/80 rounded-2xl p-3 flex items-center gap-3">
            <div className="relative">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-blue-500 to-indigo-500 text-white font-display font-black text-base flex items-center justify-center shadow-md">
                LC
              </div>
              <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-ink" />
            </div>
            <div className="text-left overflow-hidden">
              <span className="text-xs font-bold text-primary block truncate">Liam Carter</span>
              <span className="text-[10px] font-mono text-muted-text block">Class 10 Student</span>
              <div className="flex items-center gap-2 mt-1">
                <Mic size={10} className="text-emerald-400" />
                <Video size={10} className="text-emerald-400" />
                <span className="text-[9px] font-mono text-gold">Asking Doubt...</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Floating Glass Widget: Verification Badge */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="absolute -bottom-5 -right-4 glass px-4 py-2.5 rounded-2xl border border-gold/40 flex items-center gap-3 shadow-2xl z-20 backdrop-blur-xl"
      >
        <div className="w-8 h-8 rounded-xl bg-gold/20 flex items-center justify-center text-gold">
          <CheckCircle2 size={18} />
        </div>
        <div className="text-left">
          <span className="text-xs font-bold text-primary block">Registered Institute Educator</span>
          <span className="text-[10px] font-mono text-gold">Passionate Mentors & Experts</span>
        </div>
      </motion.div>

    </div>
  );
}
