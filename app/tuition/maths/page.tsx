import { Metadata } from "next";
import { generatePageMetadata } from "@/lib/utils/metadata";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { generateCourseSchema, generateBreadcrumbSchema } from "@/lib/schema/jsonld";
import BookDemoModal from "@/components/shared/BookDemoModal";
import OnlineFormatStrip from "@/components/shared/OnlineFormatStrip";
import { Check, ArrowRight, BrainCircuit, Target, HelpCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SITE_URL } from "@/lib/constants/site";

export const metadata: Metadata = generatePageMetadata({
  title: "Online Maths Tuition for Class 5–10 | 1-on-1 Expert Tutors",
  description: "Personalized 1-on-1 online maths tuition for Class 5 to 10 students (CBSE & UP Board). Algebra, geometry, arithmetic — taught with logic, not memorization. Free demo class available.",
  path: "/tuition/maths",
});

export default function MathsTuitionPage() {
  const courseSchema = generateCourseSchema({
    name: "1-on-1 Online Mathematics Tuition",
    description: "Personalized maths classes for school students (Class 5–10) focusing on conceptual clarity and logical problem solving. CBSE and UP Board curriculum.",
    provider: "ClearKaro",
  });

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "Tuition", url: `${SITE_URL}/tuition` },
    { name: "Mathematics", url: `${SITE_URL}/tuition/maths` },
  ]);

  const curriculum = [

    {
      title: "Class 5–6",
      content: "Fractions, Decimals, Basic Geometry, Percentages, Ratio & Proportion."
    },
    {
      title: "Class 7–8",
      content: "Algebra Basics, Linear Equations, Triangles, Rational Numbers, Exponents & Powers."
    },
    {
      title: "Class 9",
      content: "Real Numbers, Polynomials, Coordinate Geometry, Triangles, Quadrilaterals, Statistics."
    },
    {
      title: "Class 10",
      content: "Quadratic Equations, Arithmetic Progressions, Circles, Trigonometry, Probability, Surface Areas."
    }
  ];

  return (
    <>
      <SchemaMarkup schema={courseSchema} />
      <SchemaMarkup schema={breadcrumbSchema} />

      <main className="min-h-screen pt-24 pb-16">
        {/* HERO */}
        <section className="container mx-auto px-4 md:px-6 pt-12 lg:pt-20 pb-16 text-center max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-primary mb-6 leading-tight">
            Maths Was Never the Problem. <span className="text-gold">The Explanation Was.</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-text mb-12 font-medium">
            Every student who 'hates maths' was never shown HOW to think about it. One good tutor changes that permanently.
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

        {/* PAIN POINT CALLOUT */}
        <section className="py-20 bg-[#0d0d0d]">
          <div className="container mx-auto px-4 md:px-6 max-w-4xl text-center">
            <div className="bg-ink-card border-2 border-gold/20 p-10 md:p-16 rounded-3xl relative">
              <HelpCircle className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 text-gold bg-[#0d0d0d] p-2" />
              <p className="text-2xl md:text-3xl font-display font-bold text-primary leading-tight italic">
                "Maths anxiety is real. But it's not permanent. It disappears the moment someone explains the <span className="text-gold underline decoration-gold/30 underline-offset-8">WHY</span>  not just the HOW."
              </p>
            </div>
          </div>
        </section>

        {/* METHODOLOGY */}
        <section className="py-20 md:py-32 container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="bg-[#111111] p-10 rounded-3xl border border-gold shadow-[0_0_30px_rgba(212,175,55,0.1)]">
              <BrainCircuit className="w-12 h-12 text-gold mb-6" />
              <h2 className="text-3xl font-display font-bold text-primary mb-6">Our Teaching Method</h2>
              <p className="text-xl text-primary/90 leading-relaxed italic">
                "We don't teach formulas. We teach the LOGIC behind formulas. When students understand WHY, they never forget HOW."
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0 mt-1">
                  <Check className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-primary mb-2">Diagnostic First</h4>
                  <p className="text-muted-text">We find the exact weak link in your previous years' concepts before moving forward.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0 mt-1">
                  <Check className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-primary mb-2">Visualization</h4>
                  <p className="text-muted-text">Geometry and Algebra aren't abstract letters. We use digital whiteboards to make them visual.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0 mt-1">
                  <Check className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-primary mb-2">Targeted Practice</h4>
                  <p className="text-muted-text">No busy-work. We solve only the problems that challenge your specific misunderstanding.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CURRICULUM */}
        <section className="py-20 bg-ink-card border-y border-brand-border">
          <div className="container mx-auto px-4 md:px-6 max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center text-primary mb-12">What We Cover</h2>
            <Accordion className="space-y-4">
              {curriculum.map((item, idx) => (
                <AccordionItem key={idx} value={`item-${idx}`} className="bg-ink border border-brand-border rounded-xl px-6">
                  <AccordionTrigger className="text-lg font-bold text-primary hover:no-underline py-6">
                    {item.title}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-text pb-6 leading-relaxed">
                    {item.content}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* PRICING TEASER */}
        <section className="py-20 md:py-32 container mx-auto px-4 md:px-6 text-center max-w-4xl">
          <div className="bg-ink border border-brand-border p-10 md:p-16 rounded-3xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gold" />
            <Target className="w-12 h-12 text-gold mx-auto mb-6 opacity-50" />
            <h2 className="text-2xl md:text-4xl font-display font-bold text-primary mb-6">Simple, Honest Pricing</h2>
            <p className="text-4xl md:text-5xl font-display font-bold text-gold mb-4">₹6,000<span className="text-lg text-muted-text font-sans font-medium">/month</span></p>
            <p className="text-lg text-muted-text mb-10">8 Personal 1-on-1 Sessions | Free Demo First</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <BookDemoModal>
                <button className="bg-gold hover:bg-gold-light text-ink font-bold h-14 px-10 rounded-lg transition-colors text-lg">
                  Book Free Demo
                </button>
              </BookDemoModal>
              <a href="/pricing" className="text-primary font-bold flex items-center justify-center gap-2 hover:text-gold transition-colors">
                View All Plans <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
