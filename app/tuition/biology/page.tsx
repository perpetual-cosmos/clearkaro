import { Metadata } from "next";
import { generatePageMetadata } from "@/lib/utils/metadata";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { generateCourseSchema, generateBreadcrumbSchema } from "@/lib/schema/jsonld";
import BookDemoModal from "@/components/shared/BookDemoModal";
import OnlineFormatStrip from "@/components/shared/OnlineFormatStrip";
import { Dna, Target, Check } from "lucide-react";
import { SITE_URL } from "@/lib/constants/site";

export const metadata: Metadata = generatePageMetadata({
  title: "Online Biology Tuition for Class 9–10 | 1-on-1 Expert Tutors",
  description: "Personalized 1-on-1 online biology tuition for Class 9 and 10 students. Life processes, cells, reproduction — understood, not memorized. CBSE & UP Board. Free demo.",
  path: "/tuition/biology",
});

export default function BiologyTuitionPage() {
  const courseSchema = generateCourseSchema({
    name: "1-on-1 Online Biology Tuition",
    description: "Cells, genetics, life processes  understand the systems that keep you alive.",
    provider: "ClearKaro",
  });

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "Tuition", url: `${SITE_URL}/tuition` },
    { name: "Biology", url: `${SITE_URL}/tuition/biology` },
  ]);

  return (
    <>
      <SchemaMarkup schema={courseSchema} />
      <SchemaMarkup schema={breadcrumbSchema} />


      <main className="min-h-screen pt-24 pb-16">
        {/* HERO */}
        <section className="container mx-auto px-4 md:px-6 pt-12 lg:pt-20 pb-16 text-center max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-primary mb-6 leading-tight">
            Biology is Memory + Logic. <span className="text-gold">We Make the Logic Stronger.</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-text mb-12 font-medium">
            Most students try to 'ratta' biology. We teach you how systems work  when you understand the mechanism, the names and diagrams follow naturally.
          </p>
          <div className="flex justify-center">
            <BookDemoModal>
              <button className="bg-gold hover:bg-gold-light text-ink font-bold h-14 px-10 rounded-lg transition-colors text-lg">
                Book Free Demo
              </button>
            </BookDemoModal>
          </div>
        </section>

        <OnlineFormatStrip />

        {/* METHOD CARD */}
        <section className="py-20 md:py-32 container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="bg-[#111] border-2 border-brand-border p-10 md:p-16 rounded-3xl grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Dna className="w-12 h-12 text-gold mb-6" />
              <h2 className="text-3xl font-display font-bold text-primary mb-6">Systems Thinking</h2>
              <p className="text-lg text-muted-text leading-relaxed italic">
                "We don't teach organs. We teach systems. Every part of biology is a cog in a machine. Once you see the machine, you don't need to 'ratta' the parts."
              </p>
            </div>
            <div className="bg-ink-card p-8 rounded-2xl border border-gold/20 shadow-2xl">
              <h3 className="text-2xl font-display font-bold text-primary mb-4">What We Cover</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-primary">
                  <Check className="w-5 h-5 text-gold" /> Life Processes in detail
                </li>
                <li className="flex items-center gap-3 text-primary">
                  <Check className="w-5 h-5 text-gold" /> Genetics and Evolution logic
                </li>
                <li className="flex items-center gap-3 text-primary">
                  <Check className="w-5 h-5 text-gold" /> Board exam diagram practice
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section className="py-20 container mx-auto px-4 md:px-6 text-center max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-primary mb-4">₹5,000<span className="text-lg text-muted-text">/month</span></h2>
          <p className="text-lg text-muted-text mb-10">8 Sessions | 1-on-1 Live | Visual Notes</p>
          <div className="flex justify-center">
            <BookDemoModal>
              <button className="bg-gold hover:bg-gold-light text-ink font-bold h-14 px-10 rounded-lg transition-colors text-lg">
                Book Free Demo
              </button>
            </BookDemoModal>
          </div>
        </section>
      </main>
    </>
  );
}
