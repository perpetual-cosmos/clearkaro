import { Metadata } from "next";
import { generatePageMetadata } from "@/lib/utils/metadata";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { generateServiceSchema, generateFAQSchema, generateBreadcrumbSchema } from "@/lib/schema/jsonld";
import BookDemoModal from "@/components/shared/BookDemoModal";
import OnlineFormatStrip from "@/components/shared/OnlineFormatStrip";
import FAQAccordion from "@/components/shared/FAQAccordion";
import { WHATSAPP_LINK } from "@/lib/constants/contact";
import { Layers, BrainCircuit, Code2, Target, Check, HelpCircle, ArrowRight } from "lucide-react";
import { SITE_URL } from "@/lib/constants/site";

export const metadata: Metadata = generatePageMetadata({
  title: "Coding Interview & Placement Preparation | 1-on-1 Online Coaching",
  description: "Crack campus placements and coding interviews with personalized 1-on-1 preparation. Data structures, algorithms, OOPs, system design basics, and mock interviews. Ideal for B.Tech and college students.",
  path: "/interview-prep",
});

export default function InterviewPrepPage() {
  const serviceSchema = generateServiceSchema({
    name: "1-on-1 Coding Interview and Placement Preparation",
    description: "Personalized 1-on-1 coaching for B.Tech and college students preparing for software engineering placements and coding interviews.",
    url: `${SITE_URL}/interview-prep`,
    audience: "B.Tech and College Students preparing for placements",
  });

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "Coding", url: `${SITE_URL}/coding` },
    { name: "Interview Prep", url: `${SITE_URL}/interview-prep` },
  ]);

  const prepFaqs = [
    {
      question: "Who is this placement preparation course for?",
      answer: "B.Tech students, college students, and final-year undergraduates preparing for campus placements, off-campus drives, and software developer (SDE) roles."
    },
    {
      question: "What topics are covered in the placement prep sessions?",
      answer: "Data Structures (arrays, linked lists, trees, graphs, stacks, queues), Algorithms (sorting, searching, dynamic programming, recursion), OOP concepts, time & space complexity, coding problem-solving strategies, and mock technical interviews."
    },
    {
      question: "Which programming language should I choose for placement prep?",
      answer: "Most company online assessments and interviews accept C++, Java, or Python. We help you master DSA in whichever language you are most comfortable with or target for your dream roles."
    },
    {
      question: "How is this different from LeetCode self-study?",
      answer: "Platforms give you problems, but when you get stuck or receive a TLE (Time Limit Exceeded), you waste hours searching for hints. In 1-on-1 sessions, your mentor spots your exact logical gap instantly and teaches you the pattern."
    },
    {
      question: "How long does it take to become placement-ready?",
      answer: "With 3–4 sessions per week, most students build solid DSA problem-solving confidence in 3–4 months. We create a customized timeline based on how close your placement season is."
    }
  ];

  const faqSchema = generateFAQSchema(prepFaqs);

  return (
    <>
      <SchemaMarkup schema={serviceSchema} />
      <SchemaMarkup schema={breadcrumbSchema} />
      <SchemaMarkup schema={faqSchema} />

      <main className="min-h-screen pt-24 pb-16">
        {/* HERO SECTION */}
        <section className="container mx-auto px-4 md:px-6 pt-12 lg:pt-20 pb-16 text-center max-w-4xl">
          <span className="text-xs font-mono uppercase tracking-widest text-gold bg-gold/10 px-4 py-1.5 rounded-full border border-gold/30 mb-6 inline-block">
            For B.Tech & College Students
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-primary mb-6 leading-tight">
            Crack Coding Interviews. <span className="text-gold">Not Because You Got Lucky.</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-text mb-12 font-medium max-w-3xl mx-auto">
            1-on-1 live mentoring on Data Structures, Algorithms, OOPs, and Technical Mock Interviews. Built specifically for campus placements and SDE roles.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <BookDemoModal>
              <button className="bg-gold hover:bg-gold-light text-ink font-bold h-14 px-8 rounded-lg w-full sm:w-auto transition-colors text-lg">
                Book Free Trial Session
              </button>
            </BookDemoModal>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-gold text-gold hover:bg-gold/10 font-bold h-14 px-8 rounded-lg w-full sm:w-auto flex items-center justify-center transition-colors text-lg"
            >
              Discuss Placement Strategy
            </a>
          </div>
        </section>

        <OnlineFormatStrip />

        {/* WHO THIS IS FOR */}
        <section className="py-20 bg-ink-card border-y border-brand-border">
          <div className="container mx-auto px-4 md:px-6 max-w-6xl">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-center text-primary mb-16">
              Is Placement Season Giving You Anxiety?
            </h2>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold text-primary mb-6">This program is built for you if:</h3>
                <ul className="space-y-4">
                  {[
                    "You are a B.Tech / CS / IT student in 2nd, 3rd, or final year",
                    "You want to crack SDE / Developer roles in campus or off-campus drives",
                    "You know basic syntax but panic when given an unseen DSA question",
                    "You tried self-studying LeetCode/GeeksforGeeks but kept getting stuck",
                    "Your placement season starts in 3 to 6 months and you need a clear roadmap"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-4">
                      <div className="w-6 h-6 rounded-full bg-gold/10 flex items-center justify-center shrink-0 mt-1 border border-gold/30">
                        <Check className="w-3.5 h-3.5 text-gold" />
                      </div>
                      <span className="text-primary/90 text-lg">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#111111] p-8 md:p-12 border border-brand-border rounded-3xl shadow-2xl">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-6 border border-gold/20">
                  <HelpCircle className="w-6 h-6 text-gold" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-4">The Real Problem with Self-Study</h3>
                <p className="text-muted-text leading-relaxed text-base mb-4">
                  Watching YouTube tutorials gives you the illusion of learning. But in a real coding interview, no one gives you hints. You have to explain your thought process out loud while writing optimal code.
                </p>
                <p className="text-gold font-medium text-base">
                  1-on-1 mentoring trains your brain to think, articulate, and optimize live under interview conditions.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* WHAT WE COVER */}
        <section className="py-20 md:py-32 container mx-auto px-4 md:px-6 max-w-6xl">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-center text-primary mb-6">
            Comprehensive Placement Curriculum
          </h2>
          <p className="text-center text-lg text-muted-text mb-16 max-w-2xl mx-auto">
            Everything top tech companies look for during online assessments and technical interview rounds.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#111111] p-8 border border-brand-border rounded-2xl hover:border-gold/30 transition-colors">
              <Layers className="w-10 h-10 text-gold mb-6" />
              <h3 className="text-xl font-bold text-primary mb-3">Data Structures</h3>
              <p className="text-muted-text text-sm leading-relaxed">
                Arrays, Strings, Linked Lists, Stacks, Queues, Trees, Binary Search Trees, Heaps, and Graphs.
              </p>
            </div>

            <div className="bg-[#111111] p-8 border border-brand-border rounded-2xl hover:border-gold/30 transition-colors">
              <BrainCircuit className="w-10 h-10 text-gold mb-6" />
              <h3 className="text-xl font-bold text-primary mb-3">Algorithms</h3>
              <p className="text-muted-text text-sm leading-relaxed">
                Searching, Sorting, Two Pointers, Sliding Window, Recursion, Backtracking, and Dynamic Programming.
              </p>
            </div>

            <div className="bg-[#111111] p-8 border border-brand-border rounded-2xl hover:border-gold/30 transition-colors">
              <Code2 className="w-10 h-10 text-gold mb-6" />
              <h3 className="text-xl font-bold text-primary mb-3">Core CS Concepts</h3>
              <p className="text-muted-text text-sm leading-relaxed">
                Object-Oriented Programming (OOPs), Time/Space Complexity (Big-O), DBMS basics, and OS fundamentals.
              </p>
            </div>

            <div className="bg-[#111111] p-8 border border-brand-border rounded-2xl hover:border-gold/30 transition-colors">
              <Target className="w-10 h-10 text-gold mb-6" />
              <h3 className="text-xl font-bold text-primary mb-3">Mock Interviews</h3>
              <p className="text-muted-text text-sm leading-relaxed">
                Simulated 1-on-1 technical rounds with live code walkthroughs, feedback, and communication coaching.
              </p>
            </div>
          </div>
        </section>

        {/* OUR APPROACH */}
        <section className="py-20 bg-[#0d0d0d] border-y border-brand-border">
          <div className="container mx-auto px-4 md:px-6 max-w-6xl">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-center text-primary mb-16">
              Our 3-Step Preparation Roadmap
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-[#111111] p-8 border border-brand-border rounded-2xl relative">
                <span className="text-gold font-mono text-sm font-bold uppercase tracking-widest block mb-4">Step 01</span>
                <h3 className="text-xl font-bold text-primary mb-3">Assess & Identify Gaps</h3>
                <p className="text-muted-text text-sm leading-relaxed">
                  We evaluate your current coding speed, logic building habits, and language familiarity to pinpoint exactly where you get stuck.
                </p>
              </div>

              <div className="bg-[#111111] p-8 border border-brand-border rounded-2xl relative">
                <span className="text-gold font-mono text-sm font-bold uppercase tracking-widest block mb-4">Step 02</span>
                <h3 className="text-xl font-bold text-primary mb-3">Pattern Recognition</h3>
                <p className="text-muted-text text-sm leading-relaxed">
                  Instead of solving 500 random problems, we teach you core problem-solving patterns (e.g. Sliding Window, Fast/Slow Pointers, BFS/DFS).
                </p>
              </div>

              <div className="bg-[#111111] p-8 border border-brand-border rounded-2xl relative">
                <span className="text-gold font-mono text-sm font-bold uppercase tracking-widest block mb-4">Step 03</span>
                <h3 className="text-xl font-bold text-primary mb-3">Live Mock & Refine</h3>
                <p className="text-muted-text text-sm leading-relaxed">
                  Practice under realistic interview constraints. Learn how to talk through your solution, write clean code, and handle edge cases.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="py-20 md:py-32 container mx-auto px-4 md:px-6 max-w-4xl">
          <FAQAccordion title="Coding Placement Prep FAQs" faqs={prepFaqs} />
        </section>

        {/* FINAL CTA */}
        <section className="container mx-auto px-4 md:px-6 pb-20">
          <div className="bg-ink-card border border-brand-border rounded-3xl p-10 md:p-16 text-center max-w-5xl mx-auto shadow-2xl relative overflow-hidden">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-primary mb-6">
              Your placement season is closer than you think.
            </h2>
            <p className="text-lg text-muted-text mb-8 max-w-2xl mx-auto">
              Book a 1-on-1 demo session with Tarun Singh today. We will evaluate your current skills and build your personalized placement prep roadmap.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <BookDemoModal>
                <button className="bg-gold hover:bg-gold-light text-ink font-bold h-14 px-10 rounded-lg transition-colors text-lg">
                  Book Free Placement Demo
                </button>
              </BookDemoModal>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-gold text-gold hover:bg-gold/10 font-bold h-14 px-10 rounded-lg flex items-center justify-center transition-colors text-lg"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
