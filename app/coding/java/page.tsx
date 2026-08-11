import { Metadata } from "next";
import { generatePageMetadata } from "@/lib/utils/metadata";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { generateCourseSchema, generateBreadcrumbSchema } from "@/lib/schema/jsonld";
import BookDemoModal from "@/components/shared/BookDemoModal";
import OnlineFormatStrip from "@/components/shared/OnlineFormatStrip";
import { Coffee, Target, Check } from "lucide-react";
import { SITE_URL } from "@/lib/constants/site";

export const metadata: Metadata = generatePageMetadata({
  title: "1-on-1 Online Java Classes | OOP & Placement Preparation",
  description: "Learn Java with a personal tutor. OOP concepts, data structures, and interview preparation for school and college students. Book a free demo class.",
  path: "/coding/java",
});

export default function JavaCodingPage() {
  const courseSchema = generateCourseSchema({
    name: "1-on-1 Online Java Coding",
    description: "Personalized Java classes focusing on Object Oriented Programming and placement readiness.",
    provider: "ClearKaro",
  });

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "Coding", url: `${SITE_URL}/coding` },
    { name: "Java", url: `${SITE_URL}/coding/java` },
  ]);

  return (
    <>
      <SchemaMarkup schema={courseSchema} />
      <SchemaMarkup schema={breadcrumbSchema} />


      <main className="min-h-screen pt-24 pb-16">
        {/* HERO */}
        <section className="container mx-auto px-4 md:px-6 pt-12 lg:pt-20 pb-16 text-center max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-primary mb-6 leading-tight">
            Learn Java. The Language that <span className="text-gold">Runs Half the World.</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-text mb-12 font-medium">
            From ICSE school boards to billion-dollar enterprise apps  Java is everywhere. We make OOPs (Object Oriented Programming) intuitive, not confusing.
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
              <Coffee className="w-12 h-12 text-gold mb-6" />
              <h2 className="text-3xl font-display font-bold text-primary mb-6">OOPs Made Easy</h2>
              <p className="text-lg text-muted-text leading-relaxed italic mb-8">
                "We explain Classes and Objects using real-world examples  cars, banks, characters. When you understand the mental model, the code is simple."
              </p>
            </div>
            <div className="bg-ink-card p-10 rounded-3xl border border-gold/20 shadow-2xl">
              <h3 className="text-2xl font-display font-bold text-primary mb-4">Board & Placement Focus</h3>
              <p className="text-muted-text leading-relaxed">
                "Whether you're prepping for ICSE Class 10 or your first job interview, we tailor the curriculum to exactly what you need to succeed."
              </p>
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section className="py-20 container mx-auto px-4 md:px-6 text-center max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-primary mb-4">₹8,000<span className="text-lg text-muted-text">/month</span></h2>
          <p className="text-lg text-muted-text mb-10">8 Sessions | 1-on-1 Live | Interview Prep</p>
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
