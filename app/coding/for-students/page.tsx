import { Metadata } from "next";
import { generatePageMetadata } from "@/lib/utils/metadata";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { generateCourseSchema, generateBreadcrumbSchema } from "@/lib/schema/jsonld";
import BookDemoModal from "@/components/shared/BookDemoModal";
import OnlineFormatStrip from "@/components/shared/OnlineFormatStrip";
import { Gamepad2, Target, Check } from "lucide-react";
import { SITE_URL } from "@/lib/constants/site";

export const metadata: Metadata = generatePageMetadata({
  title: "Coding for School Students (Class 6–10) | Real Programming Classes",
  description: "1-on-1 real coding classes for school students in Class 6–10. Python, C++, or Java — not drag-and-drop. Logic building and genuine programming skills. Free demo class.",
  path: "/coding/for-students",
});

export default function CodingForStudentsPage() {
  const courseSchema = generateCourseSchema({
    name: "1-on-1 Online Coding for Students",
    description: "Personalized coding classes for school students (Class 6-10) focusing on logic building and real programming languages.",
    provider: "ClearKaro",
  });

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "Coding", url: `${SITE_URL}/coding` },
    { name: "Coding for School Students", url: `${SITE_URL}/coding/for-students` },
  ]);

  return (
    <>
      <SchemaMarkup schema={courseSchema} />
      <SchemaMarkup schema={breadcrumbSchema} />


      <main className="min-h-screen pt-24 pb-16">
        {/* HERO */}
        <section className="container mx-auto px-4 md:px-6 pt-12 lg:pt-20 pb-16 text-center max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-primary mb-6 leading-tight">
            Stop Playing Games. <span className="text-gold">Start Building Them.</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-text mb-12 font-medium">
            No drag-and-drop blocks. We teach school students (Class 6–10) how to write REAL code in Python, C++, or Java. Real logic, real skills, real future.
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
              <Gamepad2 className="w-12 h-12 text-gold mb-6" />
              <h2 className="text-3xl font-display font-bold text-primary mb-6">Real Skills Only</h2>
              <p className="text-lg text-muted-text leading-relaxed italic mb-8">
                "We don't believe in 'toy' languages. We teach the same languages used by NASA and Google  just at a pace that makes sense for a student."
              </p>
            </div>
            <div className="bg-ink-card p-10 rounded-3xl border border-gold/20 shadow-2xl">
              <h3 className="text-2xl font-display font-bold text-primary mb-4">Logical Thinking</h3>
              <p className="text-muted-text leading-relaxed">
                "Coding is the ultimate logic exercise. It teaches students how to break big problems into small, solvable steps. That's a skill that helps in Maths, Physics, and life."
              </p>
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section className="py-20 container mx-auto px-4 md:px-6 text-center max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-primary mb-4">₹8,000<span className="text-lg text-muted-text">/month</span></h2>
          <p className="text-lg text-muted-text mb-10">8 Sessions | 1-on-1 Live | Student Portfolio</p>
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
