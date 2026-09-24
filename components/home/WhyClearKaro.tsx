"use client";

import { motion } from "framer-motion";
import { UserCheck, ShieldCheck, Clock, MessageSquare, Star, Award } from "lucide-react";

const DIFFERENTIATORS = [
  {
    icon: UserCheck,
    title: "1-on-1 Dedicated Mentorship",
    description: "Unlike 60-student batch coaching centers, your child has the tutor's undivided 100% focus during every single minute of live class.",
  },
  {
    icon: ShieldCheck,
    title: "Handpicked Verified Educators",
    description: "We don't onboard hundreds of unverified tutors. Every educator undergoes rigorous qualification, communication, and teaching style evaluations.",
  },
  {
    icon: Clock,
    title: "Flexible Scheduling & Zero Commute",
    description: "Save 2 hours lost in daily city traffic. Schedule sessions around school tests and extracurricular activities from the comfort of home.",
  },
  {
    icon: MessageSquare,
    title: "Instant Doubt Support on WhatsApp",
    description: "Learning doesn't stop when class ends. Students can send doubts on WhatsApp and receive detailed step-by-step guidance within hours.",
  },
];

export default function WhyClearKaro() {
  return (
    <section className="py-24 bg-ink-card/60 relative overflow-hidden border-y border-brand-border">
      <div className="container mx-auto px-6 relative z-10 max-w-6xl">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="text-xs font-mono uppercase tracking-widest text-gold bg-gold/10 px-4 py-1.5 rounded-full border border-gold/30">
            Concrete Differentiators
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-4 mb-4 text-primary">
            Why Parents & Students Choose ClearKaro
          </h2>
          <p className="text-muted-text text-lg">
            We're not Vedantu or Byju's. They excel at scale. <span className="text-gold font-medium">We excel at personal.</span>
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {DIFFERENTIATORS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-[#111111] p-8 rounded-2xl border border-brand-border hover:border-gold/40 transition-all shadow-xl flex items-start gap-6"
              >
                <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center shrink-0 border border-gold/20 text-gold">
                  <Icon size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary mb-3">{item.title}</h3>
                  <p className="text-muted-text text-sm leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Social Proof Stats Banner */}
        <div className="bg-ink p-8 rounded-3xl border border-gold/30 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center text-gold">
              <Award size={24} />
            </div>
            <div>
              <div className="flex items-center gap-1 text-gold">
                <Star size={18} className="fill-gold" />
                <Star size={18} className="fill-gold" />
                <Star size={18} className="fill-gold" />
                <Star size={18} className="fill-gold" />
                <Star size={18} className="fill-gold" />
                <span className="text-white font-bold ml-2">4.9 / 5 Rating</span>
              </div>
              <p className="text-xs font-mono text-muted-text mt-1">Based on student feedback across 15+ Indian cities</p>
            </div>
          </div>

          <div className="flex items-center gap-8 border-t md:border-t-0 md:border-l border-brand-border pt-4 md:pt-0 md:pl-8">
            <div>
              <span className="text-2xl md:text-3xl font-display font-bold text-primary">1,000+</span>
              <p className="text-xs font-mono text-muted-text">Students Mentored</p>
            </div>
            <div>
              <span className="text-2xl md:text-3xl font-display font-bold text-primary">98%</span>
              <p className="text-xs font-mono text-muted-text">Recommendation Rate</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
