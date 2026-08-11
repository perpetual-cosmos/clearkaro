"use client";

import { Calendar as CalendarIcon, Clock, CheckCircle2, Sparkles } from "lucide-react";

export default function DemoBookingVector() {
  return (
    <div className="w-full h-full flex flex-col justify-between p-4 bg-ink/90 border border-gold/30 rounded-2xl relative overflow-hidden select-none">
      {/* Glow Effect */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full blur-2xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-brand-border/60 pb-3">
        <div className="flex items-center gap-2 text-gold font-bold text-xs">
          <CalendarIcon size={16} />
          <span>Select Free Demo Slot</span>
        </div>
        <span className="px-2 py-0.5 rounded bg-gold/10 border border-gold/20 text-gold text-[10px] font-mono">
          FREE
        </span>
      </div>

      {/* Calendar Mini Grid */}
      <div className="my-3">
        <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-mono text-muted-text mb-2">
          <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
        </div>
        <div className="grid grid-cols-7 gap-1.5 text-center text-xs font-mono">
          <span className="p-1 text-muted-text/40">12</span>
          <span className="p-1 text-muted-text/40">13</span>
          <span className="p-1 rounded bg-gold/20 text-gold font-bold ring-1 ring-gold">14</span>
          <span className="p-1 text-primary">15</span>
          <span className="p-1 text-primary">16</span>
          <span className="p-1 text-primary">17</span>
          <span className="p-1 text-primary">18</span>
        </div>
      </div>

      {/* Time Slots */}
      <div className="space-y-2 mb-2">
        <div className="flex items-center justify-between p-2 rounded-xl bg-gold/15 border border-gold/40 text-xs font-mono text-gold font-bold">
          <div className="flex items-center gap-2">
            <Clock size={14} />
            <span>05:00 PM - 06:00 PM</span>
          </div>
          <CheckCircle2 size={14} className="text-gold fill-gold/20" />
        </div>
        <div className="flex items-center justify-between p-2 rounded-xl bg-ink-surface border border-brand-border/40 text-xs font-mono text-muted-text">
          <div className="flex items-center gap-2">
            <Clock size={14} />
            <span>07:00 PM - 08:00 PM</span>
          </div>
          <span className="text-[10px]">Available</span>
        </div>
      </div>

      {/* Confirm Button */}
      <div className="w-full py-2 bg-gradient-to-r from-gold to-gold-light text-ink rounded-xl font-display font-black text-xs text-center shadow-lg uppercase tracking-wider flex items-center justify-center gap-1">
        <Sparkles size={14} /> Confirm Free Demo
      </div>
    </div>
  );
}
