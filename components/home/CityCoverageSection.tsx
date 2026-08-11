"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Navigation, ArrowRight } from "lucide-react";

const CITIES = [
  { name: "Delhi", count: "250+ Tutors", href: "/locations/delhi" },
  { name: "Noida", count: "180+ Tutors", href: "/locations/noida" },
  { name: "Gurgaon", count: "210+ Tutors", href: "/locations/gurgaon" },
  { name: "Lucknow", count: "160+ Tutors", href: "/locations/lucknow" },
  { name: "Jaipur", count: "140+ Tutors", href: "/locations/jaipur" },
  { name: "Chandigarh", count: "120+ Tutors", href: "/locations/chandigarh" },
  { name: "Kanpur", count: "110+ Tutors", href: "/locations/kanpur" },
  { name: "Agra", count: "90+ Tutors", href: "/locations/agra" },
  { name: "Allahabad", count: "85+ Tutors", href: "/locations/allahabad" },
];

export default function CityCoverageSection() {
  return (
    <section className="py-24 relative overflow-hidden bg-ink-card/40 border-t border-brand-border">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-gold/10 blur-[170px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Seamless Floating India Map Vector Image (NO card container) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-6 relative flex items-center justify-center"
          >
            <div className="relative w-full max-w-[500px] filter drop-shadow-[0_15px_40px_rgba(212,175,55,0.2)] transition-transform duration-500 hover:scale-[1.02]">
              <Image
                src="/images/vectors/india_city_map.png"
                alt="ClearKaro India Regional Coverage Map Illustration"
                width={650}
                height={650}
                className="w-full h-auto object-contain"
              />
            </div>
          </motion.div>

          {/* Right Column: Information & City Selection Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-6 flex flex-col items-start"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs font-mono tracking-widest uppercase mb-4">
              <Navigation size={14} className="animate-pulse" />
              <span>Pan-India Presence</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-left">
              Now Serving Students in <br />
              <span className="text-gradient-gold">15+ Major Cities</span>
            </h2>

            <p className="text-muted-text text-lg mb-8 leading-relaxed">
              We connect students across Metro and Tier-2 hubs with top-tier 1-on-1 online tutors. 
              Find expert tutors near your city with syllabus alignment.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full mb-8">
              {CITIES.map((city) => (
                <Link
                  key={city.name}
                  href={city.href}
                  className="px-4 py-3 rounded-xl border border-brand-border bg-ink-card hover:bg-gold/10 hover:border-gold text-primary hover:text-gold transition-all duration-300 flex flex-col group shadow-sm"
                >
                  <div className="flex items-center gap-2 mb-0.5">
                    <MapPin size={14} className="text-gold group-hover:scale-110 transition-transform" />
                    <span className="font-bold text-sm">{city.name}</span>
                  </div>
                  <span className="text-[11px] font-mono text-muted-text">{city.count}</span>
                </Link>
              ))}
            </div>

            <Link
              href="/locations"
              className="inline-flex items-center gap-2 text-gold font-bold text-sm tracking-wider uppercase hover:underline"
            >
              <span>View All Supported Cities</span>
              <ArrowRight size={16} />
            </Link>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
