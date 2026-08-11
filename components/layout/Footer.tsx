"use client";

import Link from "next/link";
import { MessageSquare, Mail, Phone, MapPin, Globe } from "lucide-react";
import { InstagramLogo, FacebookLogo } from "@phosphor-icons/react";

const FOOTER_LINKS = [
  {
    title: "Tuition",
    links: [
      { name: "Mathematics", href: "/tuition/maths" },
      { name: "Science", href: "/tuition/science" },
      { name: "Physics", href: "/tuition/physics" },
      { name: "Chemistry", href: "/tuition/chemistry" },
      { name: "Biology", href: "/tuition/biology" },
      { name: "Doubt Solving", href: "/tuition/doubt-solving" },
    ],
  },
  {
    title: "Coding",
    links: [
      { name: "Python", href: "/coding/python" },
      { name: "Java", href: "/coding/java" },
      { name: "C++", href: "/coding/cpp" },
      { name: "MERN Stack", href: "/coding/mern-stack" },
      { name: "Interview Prep", href: "/interview-prep" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About Us", href: "/about" },
      { name: "Pricing", href: "/pricing" },
      { name: "Reviews", href: "/reviews" },
      { name: "Resources", href: "/resources" },
      { name: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Cities",
    links: [
      { name: "Delhi", href: "/locations/delhi" },
      { name: "Lucknow", href: "/locations/lucknow" },
      { name: "Kanpur", href: "/locations/kanpur" },
      { name: "Noida", href: "/locations/noida" },
      { name: "View All Cities", href: "/locations" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink-card border-t border-brand-border pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-20">
          {/* Brand Col */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-gold rounded-lg flex items-center justify-center font-display font-black text-ink text-xl">
                C
              </div>
              <span className="text-2xl font-display font-black tracking-tighter text-primary">
                Clear<span className="text-gold">Karo</span>
              </span>
            </Link>
            <p className="text-muted-text max-w-sm mb-8 leading-relaxed">
              India&apos;s Most Personal Online Classroom. 1-on-1 coding & tuition for
              School (Class 5–12) and College Students. Ask anything. Learn at your pace.
            </p>
            <div className="flex gap-4">
              {[InstagramLogo, FacebookLogo, Globe].map((Icon, i) => (
                <Link key={i} href="#" className="w-10 h-10 rounded-full border border-brand-border flex items-center justify-center text-muted-text hover:text-gold hover:border-gold transition-all">
                  <Icon size={20} />
                </Link>
              ))}
            </div>
          </div>

          {/* Links Cols */}
          {FOOTER_LINKS.map((col) => (
            <div key={col.title}>
              <h4 className="text-primary font-bold uppercase tracking-widest text-xs mb-6">
                {col.title}
              </h4>
              <ul className="space-y-4">
                {col.links.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-muted-text hover:text-gold transition-colors text-sm font-medium">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-brand-border flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-muted-text text-sm font-mono">
            © {new Date().getFullYear()} ClearKaro | India&apos;s Most Personal Online Classroom
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <div className="flex items-center gap-2 text-xs font-bold text-gold uppercase tracking-tighter">
              <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              Google Rating 4.9★
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-gold uppercase tracking-tighter">
              <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              SSL Secure
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-gold uppercase tracking-tighter">
              <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              1,000+ Students
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
