import { Metadata } from "next";
import { generatePageMetadata } from "@/lib/utils/metadata";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { generateCourseSchema, generateBreadcrumbSchema } from "@/lib/schema/jsonld";
import BookDemoModal from "@/components/shared/BookDemoModal";
import OnlineFormatStrip from "@/components/shared/OnlineFormatStrip";
import { Check, ArrowRight, Zap, Target, Lightbulb } from "lucide-react";
import { SITE_URL } from "@/lib/constants/site";

export const metadata: Metadata = generatePageMetadata({
  title: "Online Physics Tuition for Class 9–10 | 1-on-1 Expert Tutors",
  description: "1-on-1 online physics tuition for Class 9 and 10 students (CBSE & UP Board). Force, motion, electricity, light — made genuinely clear. Book a free demo class today.",
  path: "/tuition/physics",
});

export default function PhysicsTuitionPage() {
  const courseSchema = generateCourseSchema({
    name: "1-on-1 Online Physics Tuition",
    description: "Personalized physics tuition for Class 9 and 10 students covering force, motion, electricity, light, and more. CBSE and UP Board curriculum.",
    provider: "ClearKaro",
  });

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "Tuition", url: `${SITE_URL}/tuition` },
    { name: "Physics", url: `${SITE_URL}/tuition/physics` },
  ]);

  return (
    <>
      <SchemaMarkup schema={courseSchema} />
      <SchemaMarkup schema={breadcrumbSchema} />


      <main className="min-h-screen pt-24 pb-16">
        {/* HERO */}
        <section className="container mx-auto px-4 md:px-6 pt-12 lg:pt-20 pb-16 text-center max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-primary mb-6 leading-tight">
            Physics Isn't Hard. <span className="text-gold">It's Just Been Explained Badly.</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-text mb-12 font-medium">
            Force, motion, electricity, light  these aren't abstract concepts. They're things happening around you right now. We show you that connection.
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

        {/* PAIN CALLOUT */}
        <section className="py-20 bg-[#0d0d0d]">
          <div className="container mx-auto px-4 md:px-6 max-w-4xl text-center">
            <div className="bg-[#111] border-l-4 border-l-gold p-10 md:p-16 rounded-r-3xl shadow-xl">
              <p className="text-xl md:text-2xl text-primary leading-relaxed italic">
                "Most students memorise Newton's laws without ever understanding why a ball actually falls. <span className="text-gold font-bold">We fix that from day one.</span>"
              </p>
            </div>
          </div>
        </section>

        {/* METHOD CARD */}
        <section className="py-20 md:py-32 container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="bg-ink border-2 border-gold rounded-3xl p-10 md:p-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 blur-[80px] rounded-full" />
            <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
              <div>
                <Lightbulb className="w-12 h-12 text-gold mb-6" />
                <h2 className="text-3xl font-display font-bold text-primary mb-6">Real-world first. Formula second. Always.</h2>
                <p className="text-lg text-muted-text leading-relaxed">
                  We start with something you've seen  a fan, a falling phone, a moving car  then we derive the physics from it. When you understand the phenomenon, the math becomes easy.
                </p>
              </div>
              <div className="space-y-6">
                <div className="bg-ink-card p-6 rounded-2xl border border-brand-border">
                  <h4 className="text-gold font-bold mb-2">Class 9 Covered</h4>
                  <p className="text-sm text-primary/80">Motion, Force, Gravitation, Work & Energy, Sound.</p>
                </div>
                <div className="bg-ink-card p-6 rounded-2xl border border-brand-border">
                  <h4 className="text-gold font-bold mb-2">Class 10 Covered</h4>
                  <p className="text-sm text-primary/80">Light (Reflection/Refraction), Human Eye, Electricity, Magnetic Effects.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section className="py-20 container mx-auto px-4 md:px-6 text-center max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-primary mb-4">₹5,000<span className="text-lg text-muted-text">/month</span></h2>
          <p className="text-lg text-muted-text mb-10">8 Sessions | 1-on-1 Live | Expert Tutor</p>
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
