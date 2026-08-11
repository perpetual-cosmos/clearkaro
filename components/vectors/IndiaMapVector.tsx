"use client";

import { motion } from "framer-motion";
import { MapPin, Navigation, ShieldCheck } from "lucide-react";

const MAP_NODES = [
  { city: "Delhi NCR", count: "450+ Tutors", top: "32%", left: "38%" },
  { city: "Noida", count: "180+ Tutors", top: "34%", left: "44%" },
  { city: "Gurgaon", count: "210+ Tutors", top: "38%", left: "34%" },
  { city: "Lucknow", count: "160+ Tutors", top: "45%", left: "54%" },
  { city: "Jaipur", count: "140+ Tutors", top: "48%", left: "28%" },
  { city: "Chandigarh", count: "120+ Tutors", top: "22%", left: "36%" },
  { city: "Kanpur", count: "110+ Tutors", top: "52%", left: "48%" },
];

export default function IndiaMapVector() {
  return (
    <div className="relative w-full max-w-[500px] aspect-square mx-auto p-6 bg-ink-card/90 border border-gold/30 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-xl flex flex-col justify-between select-none overflow-hidden">
      
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gold/10 blur-3xl pointer-events-none" />

      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-brand-border/60 pb-3 relative z-10">
        <div className="flex items-center gap-2">
          <Navigation size={16} className="text-gold animate-pulse" />
          <span className="text-xs font-mono font-bold text-primary uppercase tracking-wider">
            North India Live Network
          </span>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-gold/10 border border-gold/30 text-gold text-[10px] font-mono font-bold">
          15+ ACTIVE CITIES
        </span>
      </div>

      {/* Vector Interactive Grid & Nodes Area */}
      <div className="relative w-full h-64 my-4">
        {/* Subtle Map Grid lines */}
        <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" viewBox="0 0 400 250">
          <line x1="50" y1="0" x2="50" y2="250" stroke="#D4AF37" strokeDasharray="4 4" />
          <line x1="150" y1="0" x2="150" y2="250" stroke="#D4AF37" strokeDasharray="4 4" />
          <line x1="250" y1="0" x2="250" y2="250" stroke="#D4AF37" strokeDasharray="4 4" />
          <line x1="350" y1="0" x2="350" y2="250" stroke="#D4AF37" strokeDasharray="4 4" />
          <line x1="0" y1="60" x2="400" y2="60" stroke="#D4AF37" strokeDasharray="4 4" />
          <line x1="0" y1="130" x2="400" y2="130" stroke="#D4AF37" strokeDasharray="4 4" />
          <line x1="0" y1="200" x2="400" y2="200" stroke="#D4AF37" strokeDasharray="4 4" />
          
          {/* Interconnecting glowing vectors */}
          <path d="M 140,80 L 175,85 L 210,115 L 190,130 L 110,120 Z" fill="none" stroke="#D4AF37" strokeWidth="1.5" opacity="0.6" />
          <path d="M 140,80 L 144,55" fill="none" stroke="#D4AF37" strokeWidth="1.5" opacity="0.4" />
        </svg>

        {/* Floating City Nodes */}
        {MAP_NODES.map((node, i) => (
          <motion.div
            key={node.city}
            style={{ top: node.top, left: node.left }}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: i * 0.1 }}
            className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 group cursor-pointer"
          >
            <div className="relative">
              <div className="w-3 h-3 rounded-full bg-gold animate-ping opacity-75 absolute inset-0" />
              <div className="w-3.5 h-3.5 rounded-full bg-gold border-2 border-ink shadow-[0_0_10px_#D4AF37] relative z-10" />
            </div>
            <div className="bg-ink-surface/90 border border-gold/40 px-2 py-0.5 rounded-lg text-[10px] font-mono text-primary group-hover:border-gold group-hover:text-gold transition-colors shadow-md backdrop-blur-sm">
              <span className="font-bold">{node.city}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom Status Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-brand-border/60 text-[11px] font-mono text-muted-text relative z-10">
        <div className="flex items-center gap-1.5 text-gold">
          <ShieldCheck size={14} />
          <span>Local Syllabus Aligned</span>
        </div>
        <span>Instant Tutor Connect</span>
      </div>

    </div>
  );
}
