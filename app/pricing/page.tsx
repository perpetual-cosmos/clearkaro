import { Metadata } from "next";
import { generatePageMetadata } from "@/lib/utils/metadata";
import { generateFAQSchema } from "@/lib/schema/jsonld";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import PricingCard from "@/components/shared/PricingCard";
import BookDemoModal from "@/components/shared/BookDemoModal";
import FAQAccordion from "@/components/shared/FAQAccordion";
import { Check, Video, FileVideo, MessageCircle, BarChart3, RefreshCw, Gift } from "lucide-react";

export const metadata: Metadata = generatePageMetadata({
  title: "Pricing | Affordable Online Tuition & Coding Classes India",
  description: "Transparent pricing for 1-on-1 online tuition. Doubt sessions ₹300/hr. School subjects from ₹5,000/month. No hidden fees. Free demo class.",
  path: "/pricing",
});

export default function PricingPage() {
  const pricingFaqs = [
    {
      question: "Do I need to pay for the first class?",
      answer: "No. First demo class is completely free. You pay only after you're satisfied."
    },
    {
      question: "Is there a registration fee or hidden charges?",
      answer: "Zero registration fee. Zero hidden charges. The price you see is what you pay."
    },
    {
      question: "Can I pause or cancel my plan?",
      answer: "Yes. Give us 7 days notice and your plan is cancelled. No penalties, no drama."
    },
    {
      question: "Can I pay per class instead of monthly?",
      answer: "For doubt sessions yes — ₹300/session, book as needed. For regular tuition, monthly plans work out significantly cheaper."
    },
    {
      question: "Do you offer sibling discounts?",
      answer: "Yes — 15% off for a second child from the same family. Contact us on WhatsApp to set this up."
    },
    {
      question: "What payment methods do you accept?",
      answer: "UPI, GPay, PhonePe, Paytm, bank transfer. No cash required."
    }
  ];

  const faqSchema = generateFAQSchema(pricingFaqs);

  // Note: For a real Offer schema, you would define an Offer/Product JSON-LD.
  // We'll skip a complex custom schema for now as it's not strictly available in our jsonld.ts, 
  // but FAQ schema is included.

  return (
    <>
      <SchemaMarkup schema={faqSchema} />

      <main className="min-h-screen pt-24 pb-16">
        {/* HERO SECTION */}
        <section className="container mx-auto px-4 md:px-6 pt-12 lg:pt-20 pb-16 text-center max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-primary mb-6 leading-tight animate-in slide-in-from-bottom-8 duration-700 fade-in">
            Simple Pricing. <span className="text-gold">No Surprises.</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-text animate-in slide-in-from-bottom-8 duration-700 delay-150 fade-in font-medium max-w-3xl mx-auto">
            We believe quality education shouldn't need a 6-month contract and a loan. Every plan includes a free demo class — so you only pay when you're sure.
          </p>
        </section>

        {/* SECTION 1: DOUBT SESSIONS */}
        <section className="py-20 bg-ink-card border-y border-brand-border">
          <div className="container mx-auto px-4 md:px-6 max-w-5xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4">Just Need a Doubt Cleared?</h2>
              <p className="text-lg text-muted-text max-w-2xl mx-auto">
                No monthly commitment. Book a session when you need it. Perfect for exam season, tricky chapters, or a quick concept fix.
              </p>
            </div>
            
            <div className="max-w-md mx-auto">
              <PricingCard
                planName="Doubt Session"
                price="₹300"
                isPerSession={true}
                subtext="Book as many or as few as you need"
                includes={[
                  "1-on-1 live session (Zoom / Google Meet)",
                  "Any subject, any class, any coding topic",
                  "Session recording shared after",
                  "WhatsApp follow-up for 24 hrs",
                  "No subscription, no lock-in"
                ]}
                ctaText="Book a Doubt Session"
              />
            </div>
          </div>
        </section>

        {/* SECTION 2: MONTHLY PLANS */}
        <section className="py-20 md:py-32 container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-primary mb-4">Monthly Tuition Plans — Class 5 to 10</h2>
            <p className="text-lg text-muted-text max-w-2xl mx-auto">
              8 sessions per month (2 per week). 45–60 min each. Fully personalised. Live on Zoom or Google Meet.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-5 gap-12 items-start">
            <div className="lg:col-span-3">
              <div className="bg-[#111111] border border-brand-border rounded-2xl overflow-hidden shadow-xl">
                <table className="w-full text-left">
                  <thead className="bg-ink border-b border-brand-border">
                    <tr>
                      <th className="py-5 px-6 font-bold text-primary text-lg">Subject</th>
                      <th className="py-5 px-6 font-bold text-primary text-lg text-right">Monthly Price</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-border text-primary/90">
                    <tr className="hover:bg-ink/50 transition-colors">
                      <td className="py-5 px-6 font-medium">Mathematics</td>
                      <td className="py-5 px-6 text-right font-mono text-gold font-bold text-lg">₹6,000 / mo</td>
                    </tr>
                    <tr className="hover:bg-ink/50 transition-colors">
                      <td className="py-5 px-6 font-medium">Science (Class 5–8)</td>
                      <td className="py-5 px-6 text-right font-mono text-gold font-bold text-lg">₹5,000 / mo</td>
                    </tr>
                    <tr className="hover:bg-ink/50 transition-colors">
                      <td className="py-5 px-6 font-medium">Physics (Class 9–10)</td>
                      <td className="py-5 px-6 text-right font-mono text-gold font-bold text-lg">₹5,000 / mo</td>
                    </tr>
                    <tr className="hover:bg-ink/50 transition-colors">
                      <td className="py-5 px-6 font-medium">Chemistry (Class 9–10)</td>
                      <td className="py-5 px-6 text-right font-mono text-gold font-bold text-lg">₹5,000 / mo</td>
                    </tr>
                    <tr className="hover:bg-ink/50 transition-colors">
                      <td className="py-5 px-6 font-medium">Biology (Class 9–10)</td>
                      <td className="py-5 px-6 text-right font-mono text-gold font-bold text-lg">₹5,000 / mo</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            
            <div className="lg:col-span-2">
              <PricingCard
                planName="Maths + Physics + Chemistry"
                price="₹9,000"
                originalPrice="₹16,000"
                savings="You save ₹7,000/month"
                isCombo={true}
                subtext="Perfect for Class 9–10 students preparing for boards or competitive exams."
                includes={[
                  "All 3 subjects, 1-on-1",
                  "8 sessions each per month (24 total)",
                  "Shared progress tracking across subjects",
                  "Coordinated exam prep in last 4 weeks",
                  "Free board exam crash course in March"
                ]}
                ctaText="Book Free Demo — Combo Plan"
              />
            </div>
          </div>
        </section>

        {/* EVERY PLAN INCLUDES */}
        <section className="py-20 bg-[#0d0d0d] border-y border-brand-border">
          <div className="container mx-auto px-4 md:px-6 max-w-6xl">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center text-primary mb-16">
              Every Plan Includes
            </h2>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-[#111111] p-6 rounded-2xl border border-brand-border flex items-start gap-4">
                <Video className="w-8 h-8 text-gold shrink-0 mt-1" />
                <div>
                  <h4 className="text-lg font-bold text-primary mb-2">Live 1-on-1 sessions</h4>
                  <p className="text-muted-text text-sm">On Zoom or Google Meet, fully interactive.</p>
                </div>
              </div>
              
              <div className="bg-[#111111] p-6 rounded-2xl border border-brand-border flex items-start gap-4">
                <FileVideo className="w-8 h-8 text-gold shrink-0 mt-1" />
                <div>
                  <h4 className="text-lg font-bold text-primary mb-2">Full session recordings</h4>
                  <p className="text-muted-text text-sm">Review anytime, shared directly on WhatsApp.</p>
                </div>
              </div>
              
              <div className="bg-[#111111] p-6 rounded-2xl border border-brand-border flex items-start gap-4">
                <MessageCircle className="w-8 h-8 text-gold shrink-0 mt-1" />
                <div>
                  <h4 className="text-lg font-bold text-primary mb-2">WhatsApp doubt support</h4>
                  <p className="text-muted-text text-sm">Quick answers between scheduled sessions.</p>
                </div>
              </div>
              
              <div className="bg-[#111111] p-6 rounded-2xl border border-brand-border flex items-start gap-4">
                <BarChart3 className="w-8 h-8 text-gold shrink-0 mt-1" />
                <div>
                  <h4 className="text-lg font-bold text-primary mb-2">Weekly progress report</h4>
                  <p className="text-muted-text text-sm">Direct to parents. Total transparency.</p>
                </div>
              </div>
              
              <div className="bg-[#111111] p-6 rounded-2xl border border-brand-border flex items-start gap-4">
                <RefreshCw className="w-8 h-8 text-gold shrink-0 mt-1" />
                <div>
                  <h4 className="text-lg font-bold text-primary mb-2">Free tutor replacement</h4>
                  <p className="text-muted-text text-sm">If it's not a perfect fit, we'll fix it immediately.</p>
                </div>
              </div>
              
              <div className="bg-[#111111] p-6 rounded-2xl border border-brand-border flex items-start gap-4">
                <Gift className="w-8 h-8 text-gold shrink-0 mt-1" />
                <div>
                  <h4 className="text-lg font-bold text-primary mb-2">First demo class free</h4>
                  <p className="text-muted-text text-sm">Completely free to try. No credit card needed.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PRICING PSYCHOLOGY */}
        <section className="py-20 md:py-32 container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="bg-ink border border-gold/30 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-gold/10 blur-[100px] rounded-full pointer-events-none" />
            
            <h3 className="text-2xl md:text-3xl font-display font-bold text-primary mb-10 text-center relative z-10">
              What ₹5,000/month actually looks like:
            </h3>
            
            <div className="grid md:grid-cols-2 gap-8 relative z-10 mb-12">
              <div className="bg-[#111111] p-6 rounded-2xl border border-red-500/20 relative">
                <h4 className="text-lg font-bold text-red-400 mb-4">Offline batch coaching:<br/>₹3,000–8,000/month</h4>
                <ul className="space-y-3 text-muted-text">
                  <li>→ 1 teacher, 20+ students</li>
                  <li>→ Fixed timing, rigid schedule</li>
                  <li>→ No session recordings</li>
                  <li>→ Zero personal attention</li>
                </ul>
              </div>
              
              <div className="bg-gold/10 p-6 rounded-2xl border border-gold/30 relative">
                <h4 className="text-lg font-bold text-gold mb-4">Our 1-on-1 online:<br/>₹5,000/month</h4>
                <ul className="space-y-3 text-primary/90">
                  <li>→ Fully personalised</li>
                  <li>→ Flexible timing</li>
                  <li>→ Recordings to revise</li>
                  <li>→ WhatsApp support</li>
                </ul>
              </div>
            </div>
            
            <div className="text-center relative z-10">
              <p className="text-2xl font-bold text-gold inline-block bg-gold/10 px-6 py-3 rounded-xl border border-gold/20">
                ₹5,000/month = ₹167/day. Less than a pizza.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="py-20 bg-ink-card border-y border-brand-border">
          <div className="container mx-auto px-4 md:px-6 max-w-3xl">
            <FAQAccordion title="Frequently Asked Questions" faqs={pricingFaqs} />
          </div>
        </section>

        {/* CTA BANNER */}
        <section className="container mx-auto px-4 md:px-6 pt-20">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-primary mb-8">
              Try before you commit. <span className="text-gold">Always.</span>
            </h2>
            
            <div className="flex justify-center">
              <BookDemoModal>
                <button className="bg-gold hover:bg-gold-light text-ink font-bold h-14 px-10 rounded-lg transition-colors text-lg">
                  Book Free Demo — No Payment Needed
                </button>
              </BookDemoModal>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
