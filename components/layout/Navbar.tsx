"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, MessageSquare } from "lucide-react";
import BookDemoButton from "../shared/BookDemoButton";
import { WHATSAPP_LINK } from "@/lib/constants/contact";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  {
    name: "Tuition",
    href: "/tuition",
    dropdown: [
      { name: "Maths", href: "/tuition/maths" },
      { name: "Science", href: "/tuition/science" },
      { name: "Physics", href: "/tuition/physics" },
      { name: "Class 10", href: "/tuition/class-10" },
    ],
  },
  {
    name: "Coding",
    href: "/coding",
    dropdown: [
      { name: "C++", href: "/coding/cpp" },
      { name: "Python", href: "/coding/python" },
      { name: "Java", href: "/coding/java" },
      { name: "For School", href: "/coding/for-students" },
      { name: "MERN Stack", href: "/coding/mern-stack" },
    ],
  },
  { name: "Blog", href: "/blog" },
  { name: "Cities", href: "/locations" },
  { name: "Pricing", href: "/pricing" },
  { name: "About", href: "/about" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${isScrolled ? "bg-ink/80 backdrop-blur-lg border-b border-brand-border py-3" : "bg-transparent py-6"
        }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-gold rounded-lg flex items-center justify-center font-display font-black text-ink text-xl group-hover:rotate-6 transition-transform">
            C
          </div>
          <span className="text-2xl font-display font-black tracking-tighter text-primary">
            Clear<span className="text-gold">Karo</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <div key={link.name} className="relative group py-2">
              <Link
                href={link.href}
                className="flex items-center gap-1 text-sm font-bold uppercase tracking-widest text-primary hover:text-gold transition-colors"
              >
                {link.name}
                {link.dropdown && <ChevronDown size={14} className="group-hover:rotate-180 transition-transform" />}
              </Link>

              {link.dropdown && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-ink-card border border-brand-border rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 shadow-2xl overflow-hidden">
                  {link.dropdown.map((sub) => (
                    <Link
                      key={sub.name}
                      href={sub.href}
                      className="block px-6 py-3 text-sm font-medium text-muted-text hover:text-gold hover:bg-gold/5 transition-colors"
                    >
                      {sub.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* CTAs */}
        <div className="hidden lg:flex items-center gap-4">
          <Link
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary hover:text-gold transition-colors"
          >
            <MessageSquare size={18} className="text-gold" />
            WhatsApp Us
          </Link>
          <BookDemoButton className="w-48" size="sm" />
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
          className="lg:hidden text-primary p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 top-[72px] bg-ink z-50 flex flex-col p-8 lg:hidden"
          >
            <div className="flex flex-col gap-6">
              {NAV_LINKS.map((link) => (
                <div key={link.name} className="flex flex-col gap-4">
                  <Link
                    href={link.href}
                    className="text-2xl font-bold text-primary"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                  {link.dropdown && (
                    <div className="flex flex-wrap gap-3">
                      {link.dropdown.map((sub) => (
                        <Link
                          key={sub.name}
                          href={sub.href}
                          className="px-4 py-2 bg-ink-card border border-brand-border rounded-lg text-sm text-muted-text"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-auto flex flex-col gap-4">
              <Link
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-14 border border-brand-border rounded-xl flex items-center justify-center gap-3 text-lg font-bold text-primary"
              >
                <MessageSquare className="text-gold" /> WhatsApp Us
              </Link>
              <BookDemoButton size="lg" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
