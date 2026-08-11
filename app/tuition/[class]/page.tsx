import { getCourseData, courses } from "@/lib/constants/courses";
import { notFound } from "next/navigation";
import { generatePageMetadata } from "@/lib/utils/metadata";
import { generateCourseSchema, generateBreadcrumbSchema } from "@/lib/schema/jsonld";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import BookDemoModal from "@/components/shared/BookDemoModal";
import SubjectCard from "@/components/shared/SubjectCard";
import OnlineFormatStrip from "@/components/shared/OnlineFormatStrip";
import PricingCard from "@/components/shared/PricingCard";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Check, Target, Clock, ArrowRight, HelpCircle } from "lucide-react";
import { SITE_URL } from "@/lib/constants/site";

export async function generateStaticParams() {
  return courses.filter(c => c.category === 'tuition').map((course) => ({
    class: course.slug,
  }));
}

export async function generateMetadata(props: { params: Promise<{ class: string }> }) {
  const params = await props.params;
  const course = getCourseData(params.class);
  
  if (!course || course.category !== 'tuition') return {};

  return generatePageMetadata({
    title: `1-on-1 Online Tuition for ${course.name} | ClearKaro`,
    description: `Personalized 1-on-1 online classes for ${course.name}. Maths, Science, Physics, Chemistry & Biology. Live sessions on Zoom/Meet.`,
    path: `/tuition/${params.class}`,
  });
}

export default async function TuitionClassPage(props: { params: Promise<{ class: string }> }) {
  const params = await props.params;
  const course = getCourseData(params.class);

  if (!course || course.category !== 'tuition') {
    notFound();
  }

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "Tuition", url: `${SITE_URL}/tuition` },
    { name: course.name, url: `${SITE_URL}/tuition/${params.class}` },
  ]);

  const subjects = [
    {
      iconName: "Calculator",
      subject: "Mathematics",
      tagline: `Master ${course.name} Maths logic with personalized 1-on-1 focus.`,
      href: "/tuition/maths"
    },
    {
      iconName: "Microscope",
      subject: "Science / Physics",
      tagline: `Conceptual clarity for ${course.name} Science. No more rote learning.`,
      href: course.name.includes("9") || course.name.includes("10") ? "/tuition/physics" : "/tuition/science"
    }
  ];

  return (
    <>
      <SchemaMarkup schema={generateCourseSchema(course)} />
      <SchemaMarkup schema={breadcrumbSchema} />


      <main className="min-h-screen pt-24 pb-16">
        {/* HERO */}
        <section className="container mx-auto px-4 md:px-6 pt-12 lg:pt-20 pb-16 text-center max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-primary mb-6 leading-tight">
            Personalised 1-on-1 Tuition for <span className="text-gold">{course.name}</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-text mb-12 font-medium">
            Because in a class of 40, your child is just a roll number. Here, they're the only student that matters.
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

        {/* WHY THIS CLASS IS A TURNING POINT */}
        <section className="py-20 bg-[#0d0d0d] border-y border-brand-border">
          <div className="container mx-auto px-4 md:px-6 max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center text-primary mb-12">
              Why {course.name} is a Turning Point
            </h2>
            <div className="bg-ink-card p-10 md:p-16 rounded-3xl border border-gold/20 relative">
              <HelpCircle className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 text-gold bg-[#0d0d0d] p-2" />
              <p className="text-xl md:text-2xl text-primary leading-relaxed text-center italic">
                "{course.description} This is the year foundations are built. We make sure they're solid."
              </p>
            </div>
          </div>
        </section>

        {/* SUBJECTS GRID */}
        <section className="py-20 container mx-auto px-4 md:px-6 max-w-6xl">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-center text-primary mb-16">
            Subjects for {course.name}
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {subjects.map((subj, i) => (
              <SubjectCard key={i} {...subj} classes={course.name} />
            ))}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="py-20 bg-ink-card border-y border-brand-border">
          <div className="container mx-auto px-4 md:px-6 max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center text-primary mb-12">
              How Our {course.name} Sessions Work
            </h2>
            <div className="space-y-8">
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0 border border-gold/20 font-bold text-gold">1</div>
                <div>
                  <h4 className="text-xl font-bold text-primary mb-2">We Match the Best Tutor</h4>
                  <p className="text-muted-text">Based on your child's personality and board (CBSE/ICSE/State), we match a tutor who specializes in {course.name}.</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0 border border-gold/20 font-bold text-gold">2</div>
                <div>
                  <h4 className="text-xl font-bold text-primary mb-2">Live 1-on-1 Classes</h4>
                  <p className="text-muted-text">No distractions. Just your child and the tutor on a live video call with a digital whiteboard.</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0 border border-gold/20 font-bold text-gold">3</div>
                <div>
                  <h4 className="text-xl font-bold text-primary mb-2">WhatsApp Progress Updates</h4>
                  <p className="text-muted-text">You'll know exactly what was covered and how your child performed after every single class.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section className="py-20 md:py-32 container mx-auto px-4 md:px-6 max-w-6xl">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-center text-primary mb-16">Simple Monthly Pricing</h2>
          <div className="max-w-md mx-auto">
            <PricingCard
              planName={`${course.name} Personal Plan`}
              price="₹5,000"
              subtext="8 Sessions / month | 2 sessions per week"
              includes={[
                "1-on-1 Live Sessions",
                "Full Session Recordings",
                "WhatsApp Doubt Support",
                "Weekly Progress Reports",
                "Free Tutor Replacement"
              ]}
              isCombo={true}
            />
          </div>
        </section>

        {/* CTA */}
        <section className="container mx-auto px-4 md:px-6 pb-20">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-8">
              Experience the difference in your child's confidence.
            </h2>
            <BookDemoModal>
              <button className="bg-gold hover:bg-gold-light text-ink font-bold h-14 px-10 rounded-lg transition-colors text-lg">
                Book Free Demo for {course.name}
              </button>
            </BookDemoModal>
          </div>
        </section>
      </main>
    </>
  );
}
