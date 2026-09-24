import { Metadata } from "next";
import Link from "next/link";
import { cities } from "@/lib/constants/cities";
import { generatePageMetadata } from "@/lib/utils/metadata";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { generateBreadcrumbSchema } from "@/lib/schema/jsonld";
import { SITE_URL } from "@/lib/constants/site";
import { MapPin, ArrowRight } from "lucide-react";

export const metadata: Metadata = generatePageMetadata({
  title: "1-on-1 Online Tuition Locations across India | ClearKaro",
  description: "Find top personalized 1-on-1 online tutors in Kanpur, Lucknow, Delhi, Noida, Gurgaon, Bengaluru and major Indian cities for CBSE, ICSE, State Boards & Coding.",
  path: "/locations",
});

export default function LocationsIndexPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "Locations", url: `${SITE_URL}/locations` },
  ]);

  return (
    <>
      <SchemaMarkup schema={breadcrumbSchema} />
      <main className="min-h-screen pt-24 pb-16">
        <section className="container mx-auto px-4 md:px-6 pt-12 lg:pt-16 pb-12 text-center max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-border bg-ink-card text-gold text-sm font-bold tracking-widest uppercase mb-6">
            <MapPin size={16} /> Pan-India Local Coverage
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-primary mb-6">
            1-on-1 Online Tuition Cities
          </h1>
          <p className="text-lg md:text-xl text-muted-text max-w-2xl mx-auto">
            ClearKaro connects students with expert 1-on-1 tutors across major cities in India. Select your city to explore tailored curriculum options for CBSE, ICSE, State Boards, and Coding.
          </p>
        </section>

        <section className="container mx-auto px-4 md:px-6 max-w-6xl pb-20">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {cities.map((city) => (
              <Link
                key={city.slug}
                href={`/locations/${city.slug}`}
                className="group bg-ink-card p-6 rounded-2xl border border-brand-border hover:border-gold/50 transition-all shadow-lg flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-2xl font-bold text-primary group-hover:text-gold transition-colors">
                      {city.name}
                    </h2>
                    <span className="text-xs font-mono uppercase px-2.5 py-1 rounded bg-gold/10 text-gold border border-gold/20">
                      {city.state}
                    </span>
                  </div>
                  <p className="text-sm text-muted-text mb-4 line-clamp-2">
                    {city.intro}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {city.boards.map((b) => (
                      <span key={b} className="text-[11px] font-mono bg-ink px-2 py-0.5 rounded text-primary/80 border border-brand-border">
                        {b}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center text-gold text-sm font-bold pt-4 border-t border-brand-border/60 group-hover:translate-x-1 transition-transform">
                  Explore {city.name} Tutors <ArrowRight size={16} className="ml-2" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
