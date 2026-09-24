"use client";

import { useState } from "react";
import { Mail, CheckCircle, Send, Sparkles } from "lucide-react";

export default function EmailLeadMagnet() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);

    // Simulate endpoint request / EmailJS trigger
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setEmail("");
    }, 600);
  };

  return (
    <section className="py-20 container mx-auto px-4 md:px-6 max-w-5xl">
      <div className="bg-gradient-to-r from-ink-card via-ink-surface to-ink-card border-2 border-gold/30 rounded-3xl p-8 md:p-14 relative overflow-hidden shadow-2xl">
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[350px] h-[350px] bg-gold/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="grid md:grid-cols-12 gap-8 items-center relative z-10">
          <div className="md:col-span-7">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs font-mono uppercase tracking-widest mb-4">
              <Sparkles size={14} /> Free Study Resource
            </span>
            <h3 className="text-2xl md:text-4xl font-display font-bold text-primary mb-4">
              Get Free Physics & Maths Board Revision Notes
            </h3>
            <p className="text-muted-text text-base leading-relaxed">
              Subscribe to our monthly academic newsletter and receive formula cheat-sheets, high-weightage chapter blueprints, and Python coding starter kits.
            </p>
          </div>

          <div className="md:col-span-5">
            {submitted ? (
              <div className="bg-gold/10 border border-gold/40 p-6 rounded-2xl text-center">
                <CheckCircle size={36} className="text-gold mx-auto mb-3" />
                <h4 className="text-lg font-bold text-primary mb-1">Check Your Inbox!</h4>
                <p className="text-xs text-muted-text">
                  We've sent your free revision notes and formula cheat-sheets link.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-text" size={18} />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter student or parent email"
                    className="w-full h-13 pl-11 pr-4 rounded-xl bg-ink border border-brand-border text-primary text-sm focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full h-13 bg-gold hover:bg-gold-light text-ink font-bold rounded-xl transition-all flex items-center justify-center gap-2 text-sm shadow-lg"
                >
                  {loading ? "Sending..." : "Get Free Notes"} <Send size={16} />
                </button>
                <p className="text-[11px] text-muted-text text-center font-mono">
                  No spam. Unsubscribe anytime with 1-click.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
