import { getCityData, cities } from "@/lib/constants/cities";
import { notFound } from "next/navigation";
import { generatePageMetadata } from "@/lib/utils/metadata";
import { generateLocalBusinessSchema, generateFAQSchema, generateBreadcrumbSchema } from "@/lib/schema/jsonld";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import BookDemoModal from "@/components/shared/BookDemoModal";
import OnlineFormatStrip from "@/components/shared/OnlineFormatStrip";
import SubjectCard from "@/components/shared/SubjectCard";
import FAQAccordion from "@/components/shared/FAQAccordion";
import { MapPin, Check, MonitorPlay, Zap, ArrowRight } from "lucide-react";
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
            <MapPin size={16} /> Best Home Tuition in {city.name}
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-primary mb-6 leading-tight">
            {city.h1}
          </h1>
          <p className="text-xl md:text-2xl text-muted-text mb-12 font-medium max-w-3xl mx-auto">
            Personalised 1-on-1 online coaching for CBSE, ICSE, and State Boards. Expert tutors dedicated only to your child's success.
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

        {/* WHY ONLINE WORKS FOR CITY PARENTS */}
        <section className="py-20 bg-[#0d0d0d] border-y border-brand-border">
          <div className="container mx-auto px-4 md:px-6 max-w-6xl">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-center text-primary mb-16">
              Why Online Tuition is Better for {city.name} Families
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-[#111] p-8 border border-brand-border rounded-2xl">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center text-gold mb-6">
                  <MonitorPlay size={24} />
                </div>
                <h3 className="text-xl font-bold text-primary mb-4">Zero Commute Time</h3>
                <p className="text-muted-text">No more wasting hours in traffic. Your child learns from the safety and comfort of home.</p>
              </div>
              
              <div className="bg-[#111] p-8 border border-brand-border rounded-2xl">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center text-gold mb-6">
                  <Zap size={24} />
                </div>
                <h3 className="text-xl font-bold text-primary mb-4">India's Best Tutors</h3>
                <p className="text-muted-text">Don't settle for whoever is nearby. Get access to top-tier tutors from across India.</p>
              </div>
              
              <div className="bg-[#111] p-8 border border-brand-border rounded-2xl">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center text-gold mb-6">
                  <Check size={24} />
                </div>
                <h3 className="text-xl font-bold text-primary mb-4">100% Personal</h3>
                <p className="text-muted-text">Unlike local batch coaching, we focus 100% on your child's specific syllabus and weak spots.</p>
              </div>
            </div>
          </div>
        </section>

        {/* SUBJECTS GRID */}
        <section className="py-20 container mx-auto px-4 md:px-6 max-w-7xl">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-center text-primary mb-16">
            Subjects Offered in {city.name}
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
            <h2 className="text-3xl md:text-5xl font-display font-bold text-primary mb-10">Affordable Tuition in {city.name}</h2>
            <div className="bg-ink border-2 border-gold/20 p-10 md:p-16 rounded-3xl relative overflow-hidden inline-block w-full">
              <p className="text-2xl md:text-3xl font-display font-bold text-primary mb-4">Starts at ₹5,000<span className="text-lg text-muted-text font-sans">/month</span></p>
              <p className="text-lg text-muted-text mb-8">Includes 8 live 1-on-1 sessions, study material, and doubt support.</p>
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
            <FAQAccordion faqs={city.faqs} title={`Common Questions in ${city.name}`} />
          </section>
        )}
      </main>
    </>
  );
}
