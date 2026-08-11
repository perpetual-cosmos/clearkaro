import { Metadata } from "next";
import { generatePageMetadata } from "@/lib/utils/metadata";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { generateCourseSchema, generateBreadcrumbSchema } from "@/lib/schema/jsonld";
import BookDemoModal from "@/components/shared/BookDemoModal";
import OnlineFormatStrip from "@/components/shared/OnlineFormatStrip";
import { LayoutTemplate, Target, Check } from "lucide-react";
import { SITE_URL } from "@/lib/constants/site";

export const metadata: Metadata = generatePageMetadata({
  title: "1-on-1 MERN Stack Course Online | Full Stack Web Development",
  description: "Learn full stack web development with MongoDB, Express, React, and Node.js. 1-on-1 personalized coaching for college students. Portfolio-first approach. Free demo class.",
  path: "/coding/mern-stack",
});

export default function MERNStackPage() {
  const courseSchema = generateCourseSchema({
    name: "1-on-1 Online MERN Stack Development",
    description: "Learn to build real-world web applications from scratch with 1-on-1 personal guidance.",
    provider: "ClearKaro",
  });

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "Coding", url: `${SITE_URL}/coding` },
    { name: "MERN Stack", url: `${SITE_URL}/coding/mern-stack` },
  ]);

  return (
    <>
      <SchemaMarkup schema={courseSchema} />
      <SchemaMarkup schema={breadcrumbSchema} />

      
      <main className="min-h-screen pt-24 pb-16">
        {/* HERO */}
        <section className="container mx-auto px-4 md:px-6 pt-12 lg:pt-20 pb-16 text-center max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-primary mb-6 leading-tight">
            Don't Just Learn to Code. <span className="text-gold">Learn to Build.</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-text mb-12 font-medium">
            Master the MERN Stack (MongoDB, Express, React, Node.js). We don't do theory. We build real, working web apps that you can actually deploy.
          </p>
          <div className="flex justify-center">
            <BookDemoModal>
              <button className="bg-gold hover:bg-gold-light text-ink font-bold h-14 px-10 rounded-lg transition-colors text-lg">
                Start Building Today
              </button>
            </BookDemoModal>
          </div>
        </section>

        <OnlineFormatStrip />

        {/* METHOD CARD */}
        <section className="py-20 md:py-32 container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="bg-[#111] border-2 border-brand-border p-10 md:p-16 rounded-3xl grid md:grid-cols-2 gap-12 items-center">
            <div>
              <LayoutTemplate className="w-12 h-12 text-gold mb-6" />
              <h2 className="text-3xl font-display font-bold text-primary mb-6">Zero to Deployed</h2>
              <p className="text-lg text-muted-text leading-relaxed italic mb-8">
                "Most courses leave you with a 'To-Do' app. We build a fully functional e-commerce or social platform and host it online. Real skills, real proof."
              </p>
            </div>
            <div className="space-y-6">
              <div className="bg-ink-card p-6 rounded-2xl border border-gold/20">
                <h4 className="text-gold font-bold mb-2">React & Frontend</h4>
                <p className="text-sm text-primary/80">Build beautiful, responsive UIs that feel modern and fast.</p>
              </div>
              <div className="bg-ink-card p-6 rounded-2xl border border-gold/20">
                <h4 className="text-gold font-bold mb-2">Node & Backend</h4>
                <p className="text-sm text-primary/80">Master APIs, databases, and authentication logic.</p>
              </div>
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section className="py-20 container mx-auto px-4 md:px-6 text-center max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-primary mb-4">₹10,000<span className="text-lg text-muted-text">/month</span></h2>
          <p className="text-lg text-muted-text mb-10">8 Sessions | 1-on-1 Live | Full Project Portfolio</p>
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
