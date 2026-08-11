"use client";

import BookDemoButton from "../shared/BookDemoButton";
import { MessageSquare, CheckCircle, Sparkles } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { WHATSAPP_LINK } from "@/lib/constants/contact";

export default function CTABanner() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="bg-gradient-to-r from-ink-card via-ink-surface to-ink-card border border-gold/40 rounded-3xl p-8 sm:p-14 lg:p-16 relative overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.7)] group">
          
          {/* Decorative background glow */}
          <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gold/10 blur-[150px] rounded-full pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="lg:col-span-7 text-left"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs font-mono tracking-widest uppercase mb-6">
                <Sparkles size={14} />
                <span>Start Your Learning Journey</span>
              </div>

              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black mb-6 leading-tight">
                Ready to <span className="text-gradient-gold">Transform</span> <br />
                Your Child&apos;s Grades?
              </h2>

              <p className="text-muted-text text-lg sm:text-xl max-w-xl mb-8 leading-relaxed">
                Join 1,000+ students across India already mastering Math, Science, & Coding with 1-on-1 expert guidance.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10 max-w-lg">
                <div className="flex items-center gap-2 text-sm text-primary font-medium">
                  <CheckCircle size={16} className="text-gold flex-shrink-0" />
                  <span>100% Free First Demo Session</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-primary font-medium">
                  <CheckCircle size={16} className="text-gold flex-shrink-0" />
                  <span>Registered Institute Educator</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-primary font-medium">
                  <CheckCircle size={16} className="text-gold flex-shrink-0" />
                  <span>Flexible Time Slots</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-primary font-medium">
                  <CheckCircle size={16} className="text-gold flex-shrink-0" />
                  <span>No Credit Card Needed</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <BookDemoButton size="lg" className="w-full sm:w-64 h-14" />
                <Link
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-64 h-14 border border-gold/60 text-gold rounded-xl flex items-center justify-center gap-3 font-bold hover:bg-gold/10 transition-all text-base shadow-md"
                >
                  <MessageSquare size={20} /> Talk on WhatsApp
                </Link>
              </div>
            </motion.div>

            {/* Right Seamless Vector Illustration Image (NO card box container) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="lg:col-span-5 relative flex items-center justify-center"
            >
              <div className="relative w-full max-w-[420px] filter drop-shadow-[0_15px_40px_rgba(212,175,55,0.2)] transition-transform duration-500 hover:scale-[1.03]">
                <Image
                  src="/images/vectors/cta_achievement.png"
                  alt="Student success rocket illustration"
                  width={500}
                  height={500}
                  className="w-full h-auto object-contain"
                />
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
