"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";
import { testimonials } from "@/lib/constants/testimonials";

export default function TestimonialsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isHovered]);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  const current = testimonials[currentIndex];

  return (
    <section className="py-24 relative overflow-hidden bg-ink-surface/50 border-t border-brand-border">
      {/* Background Spotlight Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gold/10 blur-[160px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="text-xs font-mono uppercase tracking-widest text-gold bg-gold/10 px-4 py-1.5 rounded-full border border-gold/30">
            Real Student Success
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-4">Loved by Students & Parents</h2>
          <p className="text-muted-text text-lg">Read how ClearKaro personalized tuition makes a difference.</p>
          <div className="w-20 h-1 bg-gold mx-auto mt-6" />
        </div>

        <div 
          className="max-w-4xl mx-auto relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="relative min-h-[320px] sm:min-h-[280px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, scale: 0.96, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -15 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="bg-ink-card/90 border border-gold/30 rounded-3xl p-8 sm:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-md relative overflow-hidden"
              >
                {/* Decorative Giant Quote Vector */}
                <Quote className="text-gold/10 w-24 h-24 absolute -top-4 -left-4 pointer-events-none" />
                <Quote className="text-gold/10 w-24 h-24 absolute -bottom-4 -right-4 pointer-events-none rotate-180" />

                <div className="relative z-10 flex flex-col items-center text-center">
                  
                  {/* Star Rating Bar */}
                  <div className="flex items-center gap-1 mb-6 bg-gold/10 px-4 py-1.5 rounded-full border border-gold/20">
                    {[...Array(current.rating || 5)].map((_, i) => (
                      <Star key={i} className="text-gold fill-gold w-4 h-4" />
                    ))}
                    <span className="text-xs font-mono text-gold ml-2 font-bold">5.0 / 5.0</span>
                  </div>

                  {/* Testimonial Quote Text */}
                  <p className="text-xl sm:text-2xl text-primary font-medium mb-8 leading-relaxed italic max-w-3xl">
                    "{current.content}"
                  </p>

                  {/* Author Meta */}
                  <div className="flex flex-col items-center">
                    {/* Avatar Initials Badge */}
                    <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-gold to-gold-light text-ink font-display font-black text-lg flex items-center justify-center mb-3 shadow-md ring-4 ring-gold/20">
                      {current.name.charAt(0)}
                    </div>
                    
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-bold text-lg text-primary">{current.name}</h4>
                      <CheckCircle2 size={16} className="text-gold" />
                    </div>

                    <div className="text-muted-text text-sm flex flex-wrap items-center justify-center gap-2">
                      <span className="text-gold font-mono">{current.role}</span>
                      <span>•</span>
                      <span>{current.city}</span>
                      {current.subject && (
                        <>
                          <span>•</span>
                          <span className="text-primary font-medium">{current.subject}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Carousel Navigation Controls */}
          <div className="flex justify-center items-center gap-6 mt-8">
            <button 
              onClick={prev} 
              aria-label="Previous testimonial"
              className="w-12 h-12 rounded-full border border-brand-border bg-ink-card flex items-center justify-center text-muted-text hover:text-gold hover:border-gold hover:scale-105 transition-all"
            >
              <ChevronLeft size={20} />
            </button>
            
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    i === currentIndex ? "w-8 bg-gold shadow-[0_0_10px_rgba(212,175,55,0.5)]" : "w-2.5 bg-brand-border hover:bg-gold/50"
                  }`}
                />
              ))}
            </div>

            <button 
              onClick={next} 
              aria-label="Next testimonial"
              className="w-12 h-12 rounded-full border border-brand-border bg-ink-card flex items-center justify-center text-muted-text hover:text-gold hover:border-gold hover:scale-105 transition-all"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
