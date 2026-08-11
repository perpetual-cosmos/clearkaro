"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import * as LucideIcons from "lucide-react";

interface SubjectCardProps {
  iconName: string;
  subject: string;
  classes?: string;
  tagline: string;
  href: string;
}

export default function SubjectCard({ iconName, subject, classes, tagline, href }: SubjectCardProps) {
  const Icon = (LucideIcons as any)[iconName] || LucideIcons.BookOpen;

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group h-full"
    >
      <Link href={href} className="block h-full">
        <div className="h-full p-8 bg-ink-card border border-brand-border rounded-2xl hover:border-gold transition-all duration-300 flex flex-col shadow-lg hover:shadow-gold/5">
          <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center text-gold mb-6 group-hover:scale-110 transition-transform">
            <Icon size={32} strokeWidth={1.5} />
          </div>
          
          <h3 className="text-2xl font-display font-bold text-primary mb-2">{subject}</h3>
          
          {classes && (
            <p className="text-gold text-sm mb-4 font-mono uppercase tracking-wider">
              {classes}
            </p>
          )}
          
          <p className="text-muted-text mb-8 leading-relaxed">
            {tagline}
          </p>

          <div className="mt-auto flex items-center text-primary font-bold text-sm tracking-wide uppercase group-hover:text-gold transition-colors">
            View Course <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
