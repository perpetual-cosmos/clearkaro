import { Metadata } from "next";
import { generatePageMetadata } from "@/lib/utils/metadata";
import { generateOrganizationSchema, generateServiceSchema, generateBreadcrumbSchema } from "@/lib/schema/jsonld";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import BookDemoModal from "@/components/shared/BookDemoModal";
import SubjectCard from "@/components/shared/SubjectCard";
import { Check } from "lucide-react";
import { SITE_URL } from "@/lib/constants/site";

export const metadata: Metadata = generatePageMetadata({
  title: "1-on-1 Online Coding Classes India | Python, Java, C++, MERN Stack",
  description: "Learn coding with a personal online tutor. 1-on-1 classes for school and college students. Python, Java, C++, MERN Stack. Start with a free demo class — taught by expert tutors at ClearKaro.",
  path: "/coding",
});

export default function CodingHubPage() {
  const schema = generateOrganizationSchema();
  const serviceSchema = generateServiceSchema({
    name: "1-on-1 Online Coding Classes",
    description: "Personalized one-on-one online coding classes for school and college students across India. Learn Python, Java, C++, and MERN Stack with expert tutors.",
    url: `${SITE_URL}/coding`,
    audience: "School and College Students",
  });
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "Coding", url: `${SITE_URL}/coding` },
  ]);

  const courses = [

    {
      iconName: "TerminalSquare",
      subject: "C++",
      classes: "Beginner to Advanced",
      tagline: "The language that teaches you how computers actually think.",
      href: "/coding/cpp"
    },
    {
      iconName: "Code2",
      subject: "Python",
      classes: "Beginner Friendly",
      tagline: "The language that feels like writing in English. Automate anything.",
      href: "/coding/python"
    },
    {
      iconName: "Coffee",
      subject: "Java",
      classes: "Interview Focus",
      tagline: "The language behind half the world's applications. #1 for placements.",
      href: "/coding/java"
    },
    {
      iconName: "LayoutTemplate",
      subject: "MERN Stack",
      classes: "Full Stack Web",
      tagline: "Build real websites that real people use. From zero to deployed.",
      href: "/coding/mern-stack"
    },
    {
      iconName: "Gamepad2",
      subject: "Coding for School",
      classes: "Class 6–10",
      tagline: "Not drag-and-drop. Real code, real logic, real programs.",
      href: "/coding/for-students"
    }
  ];

  return (
    <>
      <SchemaMarkup schema={schema} />
      <SchemaMarkup schema={serviceSchema} />
      <SchemaMarkup schema={breadcrumbSchema} />

      <main className="min-h-screen pt-24 pb-16">
        {/* HERO SECTION */}
        <section className="container mx-auto px-4 md:px-6 pt-12 lg:pt-20 pb-16 text-center max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-primary mb-6 leading-tight animate-in slide-in-from-bottom-8 duration-700 fade-in">
            Coding Isn't a Skill. <span className="text-gold">It's a Way of Thinking.</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-text mb-12 animate-in slide-in-from-bottom-8 duration-700 delay-150 fade-in font-medium max-w-3xl mx-auto">
            Anyone can learn to code. The only thing standing between you and your first program is one good teacher who makes you feel like it's possible.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in slide-in-from-bottom-8 duration-700 delay-300 fade-in">
            <BookDemoModal>
              <button className="bg-gold hover:bg-gold-light text-ink font-bold h-14 px-8 rounded-lg w-full sm:w-auto transition-colors text-lg">
                Start Coding Today
              </button>
            </BookDemoModal>
          </div>
        </section>

        {/* MANIFESTO SECTION */}
        <section className="container mx-auto px-4 md:px-6 py-12">
          <div className="bg-ink border-2 border-gold rounded-3xl p-8 md:p-16 max-w-5xl mx-auto shadow-[0_0_30px_rgba(212,175,55,0.1)] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 blur-[80px] rounded-full pointer-events-none" />
            <p className="text-xl md:text-3xl font-display font-bold text-primary leading-relaxed relative z-10">
              "We've seen students who 'failed' CS in school become confident developers in 4 months.<br /><br />
              <span className="text-gold">Not because they suddenly got smarter  because someone finally showed them that code is just logic written down.</span><br /><br />
              And logic? You already have that."
            </p>
          </div>
        </section>

        {/* PHILOSOPHY CARDS */}
        <section className="py-20 bg-[#0d0d0d] border-y border-brand-border mt-12">
          <div className="container mx-auto px-4 md:px-6 max-w-6xl">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-ink-card p-8 border border-brand-border rounded-2xl hover:border-gold/30 transition-colors">
                <h3 className="text-xl font-bold text-primary mb-4">Code is just instructions</h3>
                <p className="text-muted-text leading-relaxed">
                  A computer does EXACTLY what you tell it. That's not scary. That's power.
                </p>
              </div>

              <div className="bg-ink-card p-8 border border-brand-border rounded-2xl hover:border-gold/30 transition-colors">
                <h3 className="text-xl font-bold text-primary mb-4">Confusion is part of it</h3>
                <p className="text-muted-text leading-relaxed">
                  Every developer gets stuck. We teach you how to think through errors  not fear them.
                </p>
              </div>

              <div className="bg-ink-card p-8 border border-brand-border rounded-2xl hover:border-gold/30 transition-colors">
                <h3 className="text-xl font-bold text-primary mb-4">One concept at a time</h3>
                <p className="text-muted-text leading-relaxed">
                  We never rush. Solid foundations first. Everything else builds naturally on top.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* COURSES GRID */}
        <section className="py-20 md:py-32 container mx-auto px-4 md:px-6 max-w-7xl">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-center text-primary mb-16">
            Choose Your Path
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-center">
            {courses.map((course, i) => (
              <div key={i} className={i === 4 ? "md:col-span-2 lg:col-span-1" : ""}>
                <SubjectCard {...course} />
              </div>
            ))}
          </div>
        </section>

        {/* WHO THIS IS FOR */}
        <section className="py-20 bg-ink-card border-y border-brand-border">
          <div className="container mx-auto px-4 md:px-6 max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center text-primary mb-12">
              Who Is This For?
            </h2>
            <div className="bg-[#111111] rounded-3xl p-8 md:p-12 border border-brand-border">
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center shrink-0 mt-1">
                    <Check className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-primary mb-1">Complete beginners</h4>
                    <p className="text-muted-text">Zero experience needed. We start from absolute scratch.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center shrink-0 mt-1">
                    <Check className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-primary mb-1">School students (Class 6–10)</h4>
                    <p className="text-muted-text">Curious about tech and wanting to build real logic early.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center shrink-0 mt-1">
                    <Check className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-primary mb-1">College students</h4>
                    <p className="text-muted-text">Building their first projects for resumes and internships.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center shrink-0 mt-1">
                    <Check className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-primary mb-1">Working professionals</h4>
                    <p className="text-muted-text">Learning their first language to automate tasks or pivot careers.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center shrink-0 mt-1">
                    <Check className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-primary mb-1">Interview prep candidates</h4>
                    <p className="text-muted-text">Brushing up on DSA and core language concepts for tech placements.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
