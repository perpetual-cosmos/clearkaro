import { Metadata } from "next";
import { generatePageMetadata } from "@/lib/utils/metadata";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { generateCourseSchema, generateBreadcrumbSchema } from "@/lib/schema/jsonld";
import BookDemoModal from "@/components/shared/BookDemoModal";
import OnlineFormatStrip from "@/components/shared/OnlineFormatStrip";
import { Terminal, Target, Check, Code2 } from "lucide-react";
import { SITE_URL } from "@/lib/constants/site";

export const metadata: Metadata = generatePageMetadata({
  title: "1-on-1 Online Python Classes | Beginner to Advanced",
  description: "Learn Python programming with a personal online tutor. Beginner-friendly classes for school and college students. Projects, logic building, and real skills. Free demo class.",
  path: "/coding/python",
});

export default function PythonCodingPage() {
  const courseSchema = generateCourseSchema({
    name: "1-on-1 Online Python Coding",
    description: "Personalized Python classes focusing on logic, syntax, and real-world projects.",
    provider: "ClearKaro",
  });

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "Coding", url: `${SITE_URL}/coding` },
    { name: "Python", url: `${SITE_URL}/coding/python` },
  ]);

  return (
    <>
      <SchemaMarkup schema={courseSchema} />
      <SchemaMarkup schema={breadcrumbSchema} />


      <main className="min-h-screen pt-24 pb-16">
        {/* HERO */}
        <section className="container mx-auto px-4 md:px-6 pt-12 lg:pt-20 pb-16 text-center max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-primary mb-6 leading-tight">
            Python is the Language that <span className="text-gold">Actually Feels Like English.</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-text mb-12 font-medium">
            No scary brackets. No confusing syntax. Just pure logic. We teach you Python by building things you'll actually use.
          </p>
          <div className="flex justify-center">
            <BookDemoModal>
              <button className="bg-gold hover:bg-gold-light text-ink font-bold h-14 px-10 rounded-lg transition-colors text-lg">
                Start Coding in Python
              </button>
            </BookDemoModal>
          </div>
        </section>

        <OnlineFormatStrip />

        {/* METHOD CARD */}
        <section className="py-20 md:py-32 container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="bg-ink-card border-2 border-brand-border p-10 md:p-16 rounded-3xl grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Code2 className="w-12 h-12 text-gold mb-6" />
              <h2 className="text-3xl font-display font-bold text-primary mb-6">Build Projects, Not Just Loops</h2>
              <p className="text-lg text-muted-text leading-relaxed italic mb-8">
                "We don't spend 4 weeks on syntax. We build a simple calculator on Day 1. By Week 4, you're building games and web scrapers."
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-primary">
                  <Check className="w-5 h-5 text-gold" /> Personalized 1-on-1 attention
                </li>
                <li className="flex items-center gap-3 text-primary">
                  <Check className="w-5 h-5 text-gold" /> Automation & Data Analysis focus
                </li>
              </ul>
            </div>

            <div className="bg-[#111] p-10 rounded-3xl border border-gold/20 shadow-2xl">
              <h3 className="text-2xl font-display font-bold text-primary mb-4">Why Python?</h3>
              <p className="text-muted-text leading-relaxed">
                "Python is currently the most in-demand language in the world. From AI to Data Science to Web Dev  it's everywhere. And it's the perfect first language to learn."
              </p>
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section className="py-20 container mx-auto px-4 md:px-6 text-center max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-primary mb-4">₹8,000<span className="text-lg text-muted-text">/month</span></h2>
          <p className="text-lg text-muted-text mb-10">8 Sessions | 1-on-1 Live | Lifetime Resource Access</p>
          <div className="flex justify-center">
            <BookDemoModal>
              <button className="bg-gold hover:bg-gold-light text-ink font-bold h-14 px-10 rounded-lg transition-colors text-lg">
                Book Free Demo Class
              </button>
            </BookDemoModal>
          </div>
        </section>
      </main>
    </>
  );
}
