"use client";

import { motion } from "framer-motion";
import BookDemoButton from "../shared/BookDemoButton";
import Link from "next/link";
import Image from "next/image";
import { Sparkles, Video, CheckCircle2, Star } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-[calc(100vh-104px)] flex items-center justify-center py-12 lg:py-20 overflow-hidden">
      {/* Dynamic Ambient Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-gold/10 blur-[160px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline & Call To Action */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 text-left"
          >
            {/* Tag Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs font-mono tracking-widest uppercase mb-6"
            >
              <Sparkles size={14} className="animate-spin-slow" />
              <span>India&apos;s Premier 1-on-1 Platform</span>
            </motion.div>

            <motion.h1
              className="text-4xl sm:text-6xl lg:text-7xl font-display font-black leading-[1.02] tracking-tight mb-6"
            >
              India&apos;s Most <br />
              <span className="text-gradient-gold">Personal</span> Online <br />
              Classroom
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-lg md:text-xl text-muted-text max-w-xl mb-10 leading-relaxed"
            >
              1-on-1 personalized coding & tuition for School Students (Class 5–12) and College Students. 
              Ask questions freely. Master concepts at your own natural pace.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-12"
            >
              <BookDemoButton size="lg" className="w-full sm:w-60 h-14" showMicroCopy />
              <Link
                href="/tuition/doubt-solving"
                className="w-full sm:w-60 h-14 border border-gold/50 text-gold rounded-xl flex items-center justify-center font-bold hover:bg-gold/10 hover:border-gold transition-all text-center shadow-lg"
              >
                Solve a Doubt Now
              </Link>
            </motion.div>

            {/* Trusted Signals Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-brand-border"
            >
              <div className="flex flex-col">
                <span className="text-2xl lg:text-3xl font-display font-black text-primary">1,000+</span>
                <span className="text-xs font-mono uppercase tracking-widest text-muted-text">Active Students</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl lg:text-3xl font-display font-black text-primary flex items-center gap-1">
                  4.9 <Star size={18} className="fill-gold text-gold" />
                </span>
                <span className="text-xs font-mono uppercase tracking-widest text-muted-text">User Rating</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl lg:text-3xl font-display font-black text-primary">15+</span>
                <span className="text-xs font-mono uppercase tracking-widest text-muted-text">Cities Covered</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl lg:text-3xl font-display font-black text-primary">98%</span>
                <span className="text-xs font-mono uppercase tracking-widest text-muted-text">Recommendation</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Floating Seamless 2D Vector Illustration Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            {/* Ambient Backlight Glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-gold/25 via-gold/10 to-transparent rounded-full blur-3xl pointer-events-none" />

            {/* Seamless 2D Vector Illustration Image (NO background box/border) */}
            <div className="relative z-10 w-full max-w-[520px] filter drop-shadow-[0_15px_40px_rgba(212,175,55,0.2)] transition-transform duration-500 hover:scale-[1.03]">
              <Image
                src="/images/vectors/hero_classroom.png"
                alt="ClearKaro 1-on-1 Virtual Classroom Illustration"
                width={700}
                height={700}
                priority
                className="w-full h-auto object-contain"
              />
            </div>

            {/* Floating Glass Widget 1: Live Status */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 }}
              className="absolute top-2 left-0 sm:-left-4 glass px-4 py-2.5 rounded-2xl border border-gold/40 flex items-center gap-3 shadow-2xl z-20 backdrop-blur-xl"
            >
              <div className="w-8 h-8 rounded-xl bg-gold/20 flex items-center justify-center text-gold">
                <Video size={16} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-bold text-primary">Live 1-on-1 Session</span>
                </div>
                <span className="text-[10px] text-muted-text font-mono">HD Audio & Digital Board</span>
              </div>
            </motion.div>

            {/* Floating Glass Widget 2: Verification Badge */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2 }}
              className="absolute bottom-2 right-0 sm:-right-4 glass px-4 py-2.5 rounded-2xl border border-gold/40 flex items-center gap-3 shadow-2xl z-20 backdrop-blur-xl"
            >
              <div className="w-8 h-8 rounded-xl bg-gold/20 flex items-center justify-center text-gold">
                <CheckCircle2 size={16} />
              </div>
              <div>
                <span className="text-xs font-bold text-primary block">Registered Institute Educator</span>
                <span className="text-[10px] text-gold font-mono">Passionate Mentors & Experts</span>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
