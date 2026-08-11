"use client";

import { motion } from "framer-motion";
import DemoBookingVector from "../vectors/DemoBookingVector";
import TutorMatchVector from "../vectors/TutorMatchVector";
import LearningGrowthVector from "../vectors/LearningGrowthVector";

const STEPS = [
  {
    number: "01",
    title: "Book a Free Demo",
    description: "Fill out a quick 30-second form and pick a time slot that fits your daily routine. Zero credit card required.",
    vectorComponent: DemoBookingVector,
  },
  {
    number: "02",
    title: "Meet Your Verified Tutor",
    description: "Get matched 1-on-1 with a top 1% subject specialist tailored precisely to your syllabus (CBSE, ICSE, State Boards).",
    vectorComponent: TutorMatchVector,
  },
  {
    number: "03",
    title: "Learn, Master & Excel",
    description: "Enjoy interactive personalized sessions, clear every single doubt in real-time, and watch your grades soar.",
    vectorComponent: LearningGrowthVector,
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24 bg-ink-card/60 relative overflow-hidden border-y border-brand-border">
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 relative">
          {/* Animated Glowing Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-36 left-[15%] right-[15%] h-[2px] bg-gradient-to-r from-gold/10 via-gold/50 to-gold/10 z-0" />

          {STEPS.map((step, index) => {
            const VectorComp = step.vectorComponent;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                className="relative text-center group flex flex-col items-center"
              >
                {/* Native Vector Component Box */}
                <div className="relative mb-8 w-full max-w-[340px] aspect-square group-hover:scale-105 transition-transform duration-300">
                  {/* Step Number Tag */}
                  <div className="absolute -top-3 left-4 px-3.5 py-1 bg-gold text-ink font-display font-black text-xs rounded-full shadow-lg z-20">
                    STEP {step.number}
                  </div>

                  <VectorComp />
                </div>

                {/* Title & Description */}
                <h3 className="text-2xl font-bold mb-3 text-primary group-hover:text-gold transition-colors">
                  {step.title}
                </h3>
                <p className="text-muted-text leading-relaxed max-w-sm text-sm sm:text-base">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
