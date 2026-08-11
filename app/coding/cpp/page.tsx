import { Metadata } from "next";
import { generatePageMetadata } from "@/lib/utils/metadata";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { generateCourseSchema, generateBreadcrumbSchema } from "@/lib/schema/jsonld";
import BookDemoModal from "@/components/shared/BookDemoModal";
import OnlineFormatStrip from "@/components/shared/OnlineFormatStrip";
import { Terminal, Target, Check } from "lucide-react";
import { SITE_URL } from "@/lib/constants/site";

export const metadata: Metadata = generatePageMetadata({
  title: "1-on-1 Online C++ Classes | Programming Fundamentals",
  description: "Master C++ with a personal tutor. Programming fundamentals, problem solving, and interview preparation. For school and college students. Free demo class available.",
  path: "/coding/cpp",
});

export default function CPPCodingPage() {
  const courseSchema = generateCourseSchema({
    name: "1-on-1 Online C++ Coding",
    description: "Deep dive into pointers, memory, and efficient logic building with C++.",
    provider: "ClearKaro",
  });

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "Coding", url: `${SITE_URL}/coding` },
    { name: "C++", url: `${SITE_URL}/coding/cpp` },
  ]);

  return (
    <>
      <SchemaMarkup schema={courseSchema} />
      <SchemaMarkup schema={breadcrumbSchema} />

      
      <main className="min-h-screen pt-24 pb-16">
        {/* HERO */}
        <section className="container mx-auto px-4 md:px-6 pt-12 lg:pt-20 pb-16 text-center max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-primary mb-6 leading-tight">
            Learn C++. The Language that <span className="text-gold">Teaches You How Computers Think.</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-text mb-12 font-medium">
            Most colleges teach C++ badly. We teach it by showing you what's happening in memory. Master pointers, master logic, master programming.
          </p>
          <div className="flex justify-center">
            <BookDemoModal>
              <button className="bg-gold hover:bg-gold-light text-ink font-bold h-14 px-10 rounded-lg transition-colors text-lg">
                Book Free Demo Class
              </button>
            </BookDemoModal>
          </div>
        </section>

        <OnlineFormatStrip />

        {/* METHOD CARD */}
        <section className="py-20 md:py-32 container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="bg-[#111] border-2 border-brand-border p-10 md:p-16 rounded-3xl grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Terminal className="w-12 h-12 text-gold mb-6" />
              <h2 className="text-3xl font-display font-bold text-primary mb-6">DSA Ready from Day 1</h2>
              <p className="text-lg text-muted-text leading-relaxed italic mb-8">
                "We don't just teach C++ syntax. We teach you how to write EFFICIENT code. Perfect for students eyeing top-tier placements or competitive programming."
              </p>
            </div>
            <div className="space-y-6">
              <div className="bg-ink-card p-6 rounded-2xl border border-gold/20">
                <h4 className="text-gold font-bold mb-2">Pointers & Memory</h4>
                <p className="text-sm text-primary/80">Understand how data actually lives in RAM. No more guessing.</p>
              </div>
              <div className="bg-ink-card p-6 rounded-2xl border border-gold/20">
                <h4 className="text-gold font-bold mb-2">OOPS & STL</h4>
                <p className="text-sm text-primary/80">Master the standard library to write production-level C++.</p>
              </div>
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section className="py-20 container mx-auto px-4 md:px-6 text-center max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-primary mb-4">₹8,000<span className="text-lg text-muted-text">/month</span></h2>
          <p className="text-lg text-muted-text mb-10">8 Sessions | 1-on-1 Live | DSA Prep Included</p>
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
