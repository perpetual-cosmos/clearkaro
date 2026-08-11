"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const STEPS = [
  {
    number: "01",
    title: "Book a Free Demo",
    description: "Fill out a quick 30-second form and pick a time slot that fits your daily routine. Zero credit card required.",
    image: "/images/vectors/demo_booking.png",
    alt: "Book a free tuition demo illustration",
  },
  {
    number: "02",
    title: "Meet Your Verified Tutor",
    description: "Get matched 1-on-1 with a top subject specialist tailored precisely to your syllabus (CBSE, ICSE, State Boards).",
    image: "/images/vectors/tutor_match.png",
    alt: "Expert tutor matching illustration",
  },
  {
    number: "03",
    title: "Learn, Master & Excel",
    description: "Enjoy interactive personalized sessions, clear every single doubt in real-time, and watch your grades soar.",
    image: "/images/vectors/learning_growth.png",
    alt: "Student learning growth illustration",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24 bg-ink-card/40 relative overflow-hidden border-y border-brand-border">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-gold/5 blur-[180px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20 max-w-2xl mx-auto">
          <span className="text-xs font-mono uppercase tracking-widest text-gold bg-gold/10 px-4 py-1.5 rounded-full border border-gold/30">
            Simple 3-Step Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-4">How ClearKaro Works</h2>
          <p className="text-muted-text text-lg">Getting started takes less than 2 minutes.</p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 relative">
          {/* Animated Glowing Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-32 left-[15%] right-[15%] h-[2px] bg-gradient-to-r from-gold/10 via-gold/50 to-gold/10 z-0" />

          {STEPS.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              className="relative text-center group flex flex-col items-center"
            >
              {/* Seamless Floating Vector Image Container (NO box, NO card background) */}
              <div className="relative mb-6 w-full max-w-[300px] aspect-square flex items-center justify-center filter drop-shadow-[0_10px_25px_rgba(212,175,55,0.15)] group-hover:scale-105 transition-transform duration-300">
                {/* Floating Step Badge */}
                <div className="absolute top-0 left-2 px-3 py-1 bg-gold text-ink font-display font-black text-xs rounded-full shadow-lg z-20">
                  STEP {step.number}
                </div>

                {/* Floating Illustration Artwork */}
                <Image
                  src={step.image}
                  alt={step.alt}
                  width={360}
                  height={360}
                  loading="eager"
                  className="w-full h-auto object-contain"
                />
              </div>

              {/* Title & Description */}
              <h3 className="text-2xl font-bold mb-3 text-primary group-hover:text-gold transition-colors">
                {step.title}
              </h3>
              <p className="text-muted-text leading-relaxed max-w-sm text-sm sm:text-base">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
