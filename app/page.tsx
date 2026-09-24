import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import SubjectsGrid from "@/components/home/SubjectsGrid";
import HowItWorks from "@/components/home/HowItWorks";
import WhyClearKaro from "@/components/home/WhyClearKaro";
import EmailLeadMagnet from "@/components/home/EmailLeadMagnet";
import TestimonialsCarousel from "@/components/home/TestimonialsCarousel";
import CityCoverageSection from "@/components/home/CityCoverageSection";
import CTABanner from "@/components/home/CTABanner";
import FAQAccordion from "@/components/shared/FAQAccordion";
import { faqs } from "@/lib/constants/faqs";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { generateOrganizationSchema, generateFAQSchema } from "@/lib/schema/jsonld";
import { SITE_URL } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "ClearKaro | 1-on-1 Online Coding & Tuition for Students in India",
  description: "Personalized 1-on-1 online coding and academic tuition for school and college students across India. Learn Python, Java, C++, MERN Stack, Maths, Science & Physics. Free demo class — no commitment.",
  alternates: { canonical: SITE_URL },
};

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <SchemaMarkup schema={generateOrganizationSchema()} />
      <SchemaMarkup schema={generateFAQSchema(faqs)} />
      <HeroSection />
      <WhyClearKaro />
      <SubjectsGrid />
      <HowItWorks />
      <EmailLeadMagnet />
      <CityCoverageSection />
      <TestimonialsCarousel />

      <section className="py-24 relative overflow-hidden bg-ink-surface/30" aria-label="Frequently Asked Questions">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-gold bg-gold/10 px-4 py-1.5 rounded-full border border-gold/30">
              Got Questions?
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4">Frequently Asked Questions</h2>
            <p className="text-muted-text mt-3 text-base max-w-xl mx-auto">
              Everything you need to know about ClearKaro's 1-on-1 online tutoring — before you book your free demo.
            </p>
          </div>
          <FAQAccordion faqs={faqs} />
        </div>
      </section>

      <CTABanner />
    </main>
  );
}
