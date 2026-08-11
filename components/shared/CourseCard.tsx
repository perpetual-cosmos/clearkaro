"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import * as LucideIcons from "lucide-react";

interface CourseCardProps {
  name: string;
  slug: string;
  classes?: string[];
  iconName: string;
  category: "tuition" | "coding";
}

export default function CourseCard({ name, slug, classes, iconName, category }: CourseCardProps) {
  const Icon = (LucideIcons as any)[iconName] || LucideIcons.BookOpen;

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative h-full"
    >
      <Link href={`/${category}/${slug}`} className="block h-full">
        <div className="h-full p-8 bg-ink-card/90 backdrop-blur-sm border border-brand-border rounded-2xl group-hover:border-gold group-hover:shadow-[0_0_30px_rgba(212,175,55,0.15)] transition-all duration-300 flex flex-col relative overflow-hidden">
          
          {/* Subtle background glow on hover */}
          <div className="absolute -top-12 -right-12 w-28 h-28 bg-gold/0 group-hover:bg-gold/10 rounded-full blur-2xl transition-all duration-500 pointer-events-none" />

          {/* Top Category Badge */}
          <div className="flex items-center justify-between mb-6">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gold/20 via-gold/10 to-transparent border border-gold/20 flex items-center justify-center text-gold group-hover:scale-110 group-hover:border-gold/50 transition-all duration-300 shadow-md">
              <Icon size={30} />
            </div>
            <span className={`text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full border ${
              category === 'coding' 
                ? 'bg-blue-500/10 border-blue-500/30 text-blue-400' 
                : 'bg-gold/10 border-gold/30 text-gold'
            }`}>
              {category === 'coding' ? 'Tech & Code' : 'School Academic'}
            </span>
          </div>
          
          <h3 className="text-2xl font-bold text-primary mb-2 group-hover:text-gold transition-colors">{name}</h3>
          
          {classes ? (
            <p className="text-muted-text text-sm mb-6 font-medium flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gold/70" />
              Classes {classes.join(", ")} Standard
            </p>
          ) : (
            <p className="text-muted-text text-sm mb-6 font-medium flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400/70" />
              All Skill Levels & Beginners
            </p>
          )}

          <div className="mt-auto pt-4 border-t border-brand-border/40 flex items-center justify-between text-gold font-bold text-xs tracking-wider uppercase group-hover:text-gold-light">
            <span>Explore Curriculum</span>
            <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold group-hover:text-ink transition-all">
              <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
