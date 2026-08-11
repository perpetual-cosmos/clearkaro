"use client";

import { motion } from "framer-motion";

const FLOATING_SYMBOLS = [
  { text: "π", top: "15%", left: "8%", size: "text-2xl", delay: 0 },
  { text: "∫ dx", top: "28%", right: "10%", size: "text-xl", delay: 1.5 },
  { text: "</>", top: "65%", left: "5%", size: "text-2xl", delay: 0.8 },
  { text: "√x²", top: "78%", right: "8%", size: "text-2xl", delay: 2.2 },
  { text: "{ }", top: "45%", left: "12%", size: "text-xl", delay: 3 },
  { text: "E=mc²", top: "20%", right: "25%", size: "text-lg", delay: 1.2 },
  { text: "f(x)", top: "85%", left: "20%", size: "text-xl", delay: 2.5 },
  { text: "∞", top: "50%", right: "6%", size: "text-3xl", delay: 0.5 },
];

export default function BackgroundPattern() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* Grid Mesh Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #D4AF37 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Glow Orbs */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-gold/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 -right-48 w-96 h-96 bg-gold/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-2/3 left-1/3 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[180px] pointer-events-none" />

      {/* Floating Math & Code 2D Symbols */}
      {FLOATING_SYMBOLS.map((symbol, idx) => (
        <motion.div
          key={idx}
          style={{
            position: "absolute",
            top: symbol.top,
            left: symbol.left,
            right: symbol.right,
          }}
          initial={{ y: 0, opacity: 0.15 }}
          animate={{
            y: [-12, 12, -12],
            opacity: [0.15, 0.3, 0.15],
          }}
          transition={{
            duration: 6 + (idx % 3) * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: symbol.delay,
          }}
          className={`font-mono text-gold font-bold ${symbol.size} opacity-20 hover:opacity-50 transition-opacity`}
        >
          {symbol.text}
        </motion.div>
      ))}
    </div>
  );
}
