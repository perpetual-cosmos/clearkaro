import HeroSection from "@/components/home/HeroSection";
import SubjectsGrid from "@/components/home/SubjectsGrid";
import HowItWorks from "@/components/home/HowItWorks";
import TestimonialsCarousel from "@/components/home/TestimonialsCarousel";
import CityCoverageSection from "@/components/home/CityCoverageSection";
import CTABanner from "@/components/home/CTABanner";
import FAQAccordion from "@/components/shared/FAQAccordion";
import { faqs } from "@/lib/constants/faqs";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { generateOrganizationSchema } from "@/lib/schema/jsonld";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <SchemaMarkup schema={generateOrganizationSchema()} />
      <HeroSection />
      <SubjectsGrid />
      <HowItWorks />
      <CityCoverageSection />
      <TestimonialsCarousel />

      <section className="py-24 relative overflow-hidden bg-ink-surface/30">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-gold bg-gold/10 px-4 py-1.5 rounded-full border border-gold/30">
              Got Questions?
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4">Frequently Asked Questions</h2>
          </div>
          <FAQAccordion faqs={faqs} />
        </div>
      </section>

      <CTABanner />
    </main>
  );
}
