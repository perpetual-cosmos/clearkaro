import { Metadata } from "next";
import { generatePageMetadata } from "@/lib/utils/metadata";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { generateCourseSchema, generateBreadcrumbSchema } from "@/lib/schema/jsonld";
import BookDemoModal from "@/components/shared/BookDemoModal";
import OnlineFormatStrip from "@/components/shared/OnlineFormatStrip";
import { FlaskConical, Target, Check } from "lucide-react";
import { SITE_URL } from "@/lib/constants/site";

export const metadata: Metadata = generatePageMetadata({
  title: "Online Chemistry Tuition for Class 9–10 | 1-on-1 Expert Tutors",
  description: "Personalized 1-on-1 online chemistry tuition for Class 9 and 10 students. Equations, reactions, periodic table — made logical and clear. CBSE & UP Board. Free demo.",
  path: "/tuition/chemistry",
});

export default function ChemistryTuitionPage() {
  const courseSchema = generateCourseSchema({
    name: "1-on-1 Online Chemistry Tuition",
    description: "Atoms, bonds, reactions  we show you the logic connecting all of it.",
    provider: "ClearKaro",
  });

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "Tuition", url: `${SITE_URL}/tuition` },
    { name: "Chemistry", url: `${SITE_URL}/tuition/chemistry` },
  ]);

  return (
    <>
      <SchemaMarkup schema={courseSchema} />
      <SchemaMarkup schema={breadcrumbSchema} />


      <main className="min-h-screen pt-24 pb-16">
        {/* HERO */}
        <section className="container mx-auto px-4 md:px-6 pt-12 lg:pt-20 pb-16 text-center max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-primary mb-6 leading-tight">
            Chemistry is Just Storytelling. <span className="text-gold">Every Reaction Has a Plot.</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-text mb-12 font-medium">
            Atoms, bonds, reactions  they're not random. There's logic connecting all of it. Once you see the story, you can't unsee it.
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
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="bg-[#111] border-2 border-brand-border p-10 rounded-3xl">
              <FlaskConical className="w-12 h-12 text-gold mb-6" />
              <h2 className="text-3xl font-display font-bold text-primary mb-6">The "Why" Before the "What"</h2>
              <p className="text-lg text-muted-text leading-relaxed italic mb-8">
                "We teach the 'why does this react?' before the 'what happens'. That shift makes everything memorable  no more rote learning."
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-primary">
                  <Check className="w-5 h-5 text-gold" /> Personalized attention to weak areas
                </li>
                <li className="flex items-center gap-3 text-primary">
                  <Check className="w-5 h-5 text-gold" /> Practice for balancing equations
                </li>
              </ul>
            </div>

            <div className="bg-ink-card p-10 rounded-3xl border border-gold/20 shadow-2xl">
              <h3 className="text-2xl font-display font-bold text-primary mb-4">No More Rote Learning</h3>
              <p className="text-muted-text leading-relaxed">
                "Balancing equations feels impossible until you understand that atoms are just being counted. That's it. That's the whole trick."
              </p>
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section className="py-20 container mx-auto px-4 md:px-6 text-center max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-primary mb-4">₹5,000<span className="text-lg text-muted-text">/month</span></h2>
          <p className="text-lg text-muted-text mb-10">8 Sessions | 1-on-1 Live | Detailed Notes</p>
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
