import { getCityData, cities } from "@/lib/constants/cities";
import { notFound } from "next/navigation";
import { generatePageMetadata } from "@/lib/utils/metadata";
import { generateLocalBusinessSchema, generateFAQSchema, generateBreadcrumbSchema } from "@/lib/schema/jsonld";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import BookDemoModal from "@/components/shared/BookDemoModal";
import OnlineFormatStrip from "@/components/shared/OnlineFormatStrip";
import SubjectCard from "@/components/shared/SubjectCard";
import FAQAccordion from "@/components/shared/FAQAccordion";
import { MapPin, Check, MonitorPlay, Zap, GraduationCap, BookOpen, School, Map } from "lucide-react";
import { SITE_URL } from "@/lib/constants/site";

export async function generateStaticParams() {
  return cities.map((city) => ({
    city: city.slug,
  }));
}

export async function generateMetadata(props: { params: Promise<{ city: string }> }) {
  const params = await props.params;
  const cityData = getCityData(params.city);
  
  if (!cityData) return {};

  return generatePageMetadata({
    title: cityData.metaTitle,
    description: cityData.metaDescription,
    path: `/locations/${params.city}`,
  });
}

export default async function CityPage(props: { params: Promise<{ city: string }> }) {
  const params = await props.params;
  const city = getCityData(params.city);

  if (!city) {
    notFound();
  }

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "Locations", url: `${SITE_URL}/locations` },
    { name: city.name, url: `${SITE_URL}/locations/${city.slug}` },
  ]);

  const subjects = [
    {
      iconName: "Calculator",
      subject: "Mathematics",
      classes: "Class 5–10",
      tagline: `Top-rated 1-on-1 maths tutors in ${city.name}.`,
      href: "/tuition/maths"
    },
    {
      iconName: "Zap",
      subject: "Physics",
      classes: "Class 9–10",
      tagline: `Physics concepts made simple for ${city.name} students.`,
      href: "/tuition/physics"
    },
    {
      iconName: "Code2",
      subject: "Coding",
      classes: "Class 6–12",
      tagline: `Learn Python, Java or C++ from ${city.name}.`,
      href: "/coding"
    }
  ];

  return (
    <>
      <SchemaMarkup schema={generateLocalBusinessSchema(city)} />
      <SchemaMarkup schema={breadcrumbSchema} />
      {city.faqs && <SchemaMarkup schema={generateFAQSchema(city.faqs)} />}

      <main className="min-h-screen pt-24 pb-16">
        {/* HERO */}
        <section className="container mx-auto px-4 md:px-6 pt-12 lg:pt-20 pb-16 text-center max-w-5xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-border bg-ink-card text-gold text-sm font-bold tracking-widest uppercase mb-8">
            <MapPin size={16} /> 1-on-1 Online Tuition in {city.name}, {city.state}
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-primary mb-6 leading-tight">
            {city.h1}
          </h1>
          <p className="text-xl md:text-2xl text-muted-text mb-12 font-medium max-w-3xl mx-auto">
            {city.intro}
          </p>
          <div className="flex justify-center">
            <BookDemoModal>
              <button className="bg-gold hover:bg-gold-light text-ink font-bold h-14 px-10 rounded-lg transition-colors text-lg shadow-lg">
                Book Free Demo Class in {city.name}
              </button>
            </BookDemoModal>
          </div>
        </section>

        <OnlineFormatStrip />

        {/* LOCAL EDUCATIONAL LANDSCAPE & UNIQUE CITY CONTENT */}
        <section className="py-20 bg-ink-card/60 border-y border-brand-border">
          <div className="container mx-auto px-4 md:px-6 max-w-6xl">
            <div className="text-center mb-16">
              <span className="text-xs font-mono uppercase tracking-widest text-gold bg-gold/10 px-4 py-1.5 rounded-full border border-gold/30">
                Local Focus
              </span>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-primary mt-4">
                Academic Landscape in {city.name}
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Local Overview */}
              <div className="bg-[#111] p-8 border border-brand-border rounded-2xl flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center text-gold mb-6 border border-gold/20">
                    <GraduationCap size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-4">Tutoring Need in {city.name}</h3>
                  <p className="text-muted-text text-sm leading-relaxed">
                    {city.localOverview}
                  </p>
                </div>
              </div>

              {/* Board Insights */}
              <div className="bg-[#111] p-8 border border-brand-border rounded-2xl flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center text-gold mb-6 border border-gold/20">
                    <BookOpen size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-4">Board & Exam Preparation</h3>
                  <p className="text-muted-text text-sm leading-relaxed">
                    {city.boardInsights}
                  </p>
                </div>
              </div>

              {/* School Context */}
              <div className="bg-[#111] p-8 border border-brand-border rounded-2xl flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center text-gold mb-6 border border-gold/20">
                    <School size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-4">Supporting Leading Schools</h3>
                  <p className="text-muted-text text-sm leading-relaxed">
                    {city.schoolContext}
                  </p>
                </div>
              </div>
            </div>

            {/* Local Neighborhoods Strip */}
            {city.nearbyAreas && city.nearbyAreas.length > 0 && (
              <div className="mt-12 bg-ink/80 p-6 rounded-2xl border border-brand-border flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Map className="text-gold shrink-0" size={22} />
                  <span className="text-sm font-bold text-primary">Covering Major Neighborhoods in {city.name}:</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {city.nearbyAreas.map((area) => (
                    <span key={area} className="text-xs font-mono bg-ink-surface px-3 py-1 rounded-full text-gold border border-gold/20">
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* WHY ONLINE WORKS FOR CITY PARENTS */}
        <section className="py-20 bg-[#0d0d0d] border-b border-brand-border">
          <div className="container mx-auto px-4 md:px-6 max-w-6xl">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-center text-primary mb-16">
              Why Online Tuition Beats Local Batch Coaching in {city.name}
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-[#111] p-8 border border-brand-border rounded-2xl">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center text-gold mb-6">
                  <MonitorPlay size={24} />
                </div>
                <h3 className="text-xl font-bold text-primary mb-4">Zero Commute Time</h3>
                <p className="text-muted-text text-sm leading-relaxed">No more wasting hours commuting across {city.name}. Your child learns safely from home with total focus.</p>
              </div>
              
              <div className="bg-[#111] p-8 border border-brand-border rounded-2xl">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center text-gold mb-6">
                  <Zap size={24} />
                </div>
                <h3 className="text-xl font-bold text-primary mb-4">Verified Subject Experts</h3>
                <p className="text-muted-text text-sm leading-relaxed">Access top-tier B.Tech and subject specialist tutors across India dedicated 100% to your child.</p>
              </div>
              
              <div className="bg-[#111] p-8 border border-brand-border rounded-2xl">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center text-gold mb-6">
                  <Check size={24} />
                </div>
                <h3 className="text-xl font-bold text-primary mb-4">100% Personalized Pace</h3>
                <p className="text-muted-text text-sm leading-relaxed">Unlike crowded batch coaching centers, every lesson adapts to your child's exact school syllabus and weak spots.</p>
              </div>
            </div>
          </div>
        </section>

        {/* SUBJECTS GRID */}
        <section className="py-20 container mx-auto px-4 md:px-6 max-w-7xl">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-center text-primary mb-16">
            Subjects & Courses Offered in {city.name}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {subjects.map((subj, i) => (
              <SubjectCard key={i} {...subj} />
            ))}
          </div>
        </section>

        {/* PRICING */}
        <section className="py-20 bg-ink-card border-y border-brand-border">
          <div className="container mx-auto px-4 md:px-6 text-center max-w-4xl">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-primary mb-10">Affordable 1-on-1 Tuition in {city.name}</h2>
            <div className="bg-ink border-2 border-gold/20 p-10 md:p-16 rounded-3xl relative overflow-hidden inline-block w-full shadow-2xl">
              <p className="text-2xl md:text-3xl font-display font-bold text-primary mb-4">Starts at ₹5,000<span className="text-lg text-muted-text font-sans">/month</span></p>
              <p className="text-lg text-muted-text mb-8">Includes 8 live 1-on-1 sessions, custom study materials, and 24/7 WhatsApp doubt solving.</p>
              <BookDemoModal>
                <button className="bg-gold hover:bg-gold-light text-ink font-bold h-14 px-10 rounded-lg transition-colors text-lg">
                  Book Free Demo Class
                </button>
              </BookDemoModal>
            </div>
          </div>
        </section>

        {/* FAQ */}
        {city.faqs && city.faqs.length > 0 && (
          <section className="py-20 md:py-32 container mx-auto px-4 md:px-6 max-w-3xl">
            <FAQAccordion faqs={city.faqs} title={`Frequently Asked Questions in ${city.name}`} />
          </section>
        )}
      </main>
    </>
  );
}
