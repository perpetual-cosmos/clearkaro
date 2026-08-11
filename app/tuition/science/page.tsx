import { Metadata } from "next";
import { generatePageMetadata } from "@/lib/utils/metadata";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { generateCourseSchema, generateBreadcrumbSchema } from "@/lib/schema/jsonld";
import BookDemoModal from "@/components/shared/BookDemoModal";
import OnlineFormatStrip from "@/components/shared/OnlineFormatStrip";
import { Microscope, Target, Check } from "lucide-react";
import { SITE_URL } from "@/lib/constants/site";

export const metadata: Metadata = generatePageMetadata({
  title: "Online Science Tuition for Class 5–8 | 1-on-1 Expert Tutors",
  description: "Personalized 1-on-1 online science tuition for Class 5 to 8 students (CBSE & UP Board). Physics, Chemistry, Biology concepts made visual and logical. Book a free demo class.",
  path: "/tuition/science",
});

export default function ScienceTuitionPage() {
  const courseSchema = generateCourseSchema({
    name: "1-on-1 Online Science Tuition (Class 5–8)",
    description: "Curiosity-first approach to school science for Class 5–8 students. Covers Physics, Chemistry, and Biology topics from NCERT, CBSE and UP Board curricula.",
    provider: "ClearKaro",
  });

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "Tuition", url: `${SITE_URL}/tuition` },
    { name: "Science", url: `${SITE_URL}/tuition/science` },
  ]);

  return (
    <>
      <SchemaMarkup schema={courseSchema} />
      <SchemaMarkup schema={breadcrumbSchema} />
      
      <main className="min-h-screen pt-24 pb-16">

        {/* HERO */}
        <section className="container mx-auto px-4 md:px-6 pt-12 lg:pt-20 pb-16 text-center max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-primary mb-6 leading-tight">
            Science Is the Art of Asking 'Why'. <span className="text-gold">We Teach Kids to Ask Better.</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-text mb-12 font-medium">
            For Class 5 to 8, science is about building curiosity. Not memorising diagrams. We make every concept visual, logical, and genuinely interesting.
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
          <div className="bg-ink-card border border-brand-border p-10 md:p-16 rounded-3xl text-center">
            <Microscope className="w-16 h-16 text-gold mx-auto mb-8" />
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-6">Curiosity-First Approach</h2>
            <p className="text-xl text-muted-text leading-relaxed max-w-3xl mx-auto italic">
              "We start every topic with a question the student already cares about. Then we find the science in it together."
            </p>
          </div>
        </section>

        {/* PRICING */}
        <section className="py-20 container mx-auto px-4 md:px-6 text-center max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-primary mb-4">₹5,000<span className="text-lg text-muted-text">/month</span></h2>
          <p className="text-lg text-muted-text mb-10">8 Sessions | 1-on-1 Live | Visual Learning</p>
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
