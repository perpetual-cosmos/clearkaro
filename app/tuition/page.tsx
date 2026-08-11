import { Metadata } from "next";
import { generatePageMetadata } from "@/lib/utils/metadata";
import { generateOrganizationSchema, generateFAQSchema, generateServiceSchema, generateBreadcrumbSchema } from "@/lib/schema/jsonld";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import BookDemoButton from "@/components/shared/BookDemoButton";
import BookDemoModal from "@/components/shared/BookDemoModal";
import SubjectCard from "@/components/shared/SubjectCard";
import OnlineFormatStrip from "@/components/shared/OnlineFormatStrip";
import FAQAccordion from "@/components/shared/FAQAccordion";
import { faqs } from "@/lib/constants/faqs";
import { testimonials } from "@/lib/constants/testimonials";
import { Check, Play, MapPin } from "lucide-react";
import { WHATSAPP_LINK } from "@/lib/constants/contact";
import { SITE_URL } from "@/lib/constants/site";

export const metadata: Metadata = generatePageMetadata({
  title: "Online Tuition for Class 5–10 | Maths, Science, Physics | 1-on-1",
  description: "Personalized 1-on-1 online tuition for students in Class 5 to 10. Expert tutors for Maths, Science, Physics, Chemistry, and Biology. CBSE & UP Board. Book a free demo class today.",
  path: "/tuition",
});

export default function TuitionHubPage() {
  const schema = generateOrganizationSchema();
  const faqSchema = generateFAQSchema(faqs);

  const serviceSchema = generateServiceSchema({
    name: "1-on-1 Online Tuition for School Students",
    description: "Personalized online tuition for students in Class 5–10. Subjects include Mathematics, Science, Physics, Chemistry, and Biology. Live 1-on-1 sessions via Zoom/Google Meet.",
    url: `${SITE_URL}/tuition`,
    audience: "School Students Class 5 to 10",
  });
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "Tuition", url: `${SITE_URL}/tuition` },
  ]);


  const subjects = [
    {
      iconName: "Calculator",
      subject: "Mathematics",
      classes: "Class 5–10",
      tagline: "From fractions to quadratics  we make numbers logical, not scary.",
      href: "/tuition/maths"
    },
    {
      iconName: "Microscope",
      subject: "Science",
      classes: "Class 5–8",
      tagline: "Curiosity-first. Concepts before textbook.",
      href: "/tuition/science"
    },
    {
      iconName: "Zap",
      subject: "Physics",
      classes: "Class 9–10",
      tagline: "The most feared subject. Our most requested one.",
      href: "/tuition/physics"
    },
    {
      iconName: "FlaskConical",
      subject: "Chemistry",
      classes: "Class 9–10",
      tagline: "Equations, reactions, and why chemistry actually makes sense.",
      href: "/tuition/chemistry"
    },
    {
      iconName: "Dna",
      subject: "Biology",
      classes: "Class 9–10",
      tagline: "Memory + understanding. Both, together.",
      href: "/tuition/biology"
    }
  ];

  const tuitionFaqs = [
    {
      question: "Is online tuition as effective as offline?",
      answer: "For 1-on-1 sessions, online is often MORE effective. The student is in their own environment, sessions are recorded, and there's zero travel time wasted. Our results prove it."
    },
    {
      question: "What platform do you use for classes?",
      answer: "Zoom or Google Meet  whichever the family prefers. Both are free for the student to use."
    },
    {
      question: "Can my child ask doubts outside of class hours?",
      answer: "Yes. Every enrolled student gets WhatsApp access to their tutor for quick doubts between sessions."
    },
    {
      question: "How do I know if my child is improving?",
      answer: "You'll get a WhatsApp progress update after every session. No surprises  full transparency."
    },
    {
      question: "What if my child doesn't like the tutor?",
      answer: "We'll replace the tutor immediately, no questions asked. Your child's comfort is non-negotiable."
    },
    {
      question: "Is there a free trial?",
      answer: "Yes. First demo class is completely free. No card needed."
    }
  ];

  const specificFaqSchema = generateFAQSchema(tuitionFaqs);

  return (
    <>
      <SchemaMarkup schema={schema} />
      <SchemaMarkup schema={serviceSchema} />
      <SchemaMarkup schema={breadcrumbSchema} />
      <SchemaMarkup schema={specificFaqSchema} />

      <main className="min-h-screen pt-24 pb-16">
        {/* HERO SECTION */}
        <section className="container mx-auto px-4 md:px-6 pt-12 lg:pt-20 pb-16 lg:pb-24 text-center max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-primary mb-6 leading-tight animate-in slide-in-from-bottom-8 duration-700 fade-in">
            School Should Make Sense. <span className="text-gold">Now It Will.</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-text mb-8 animate-in slide-in-from-bottom-8 duration-700 delay-150 fade-in font-medium">
            1-on-1 live tuition for Class 5 to 10  where your child's confusion becomes clarity, one session at a time.
          </p>
          <div className="bg-ink-card border border-brand-border rounded-2xl p-6 md:p-8 mb-10 max-w-2xl mx-auto text-left animate-in slide-in-from-bottom-8 duration-700 delay-200 fade-in">
            <p className="text-lg leading-relaxed text-primary/90">
              "Most students don't struggle because they're not smart.<br />
              They struggle because no one ever explained it the <strong>RIGHT</strong> way.<br />
              That changes here."
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8 animate-in slide-in-from-bottom-8 duration-700 delay-300 fade-in">
            <BookDemoModal>
              <button className="bg-gold hover:bg-gold-light text-ink font-bold h-14 px-8 rounded-lg w-full sm:w-auto transition-colors text-lg">
                Book Free Demo Class
              </button>
            </BookDemoModal>
            <a href="/pricing" className="border border-gold text-gold hover:bg-gold/10 font-bold h-14 px-8 rounded-lg w-full sm:w-auto flex items-center justify-center transition-colors text-lg">
              View Pricing →
            </a>
          </div>

          <p className="text-sm text-muted-text font-medium animate-in fade-in duration-1000 delay-500 flex flex-wrap justify-center items-center gap-x-3 gap-y-2">
            <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-gold" /> Live on Zoom / Google Meet</span>
            <span className="hidden sm:inline">·</span>
            <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-gold" /> No commute</span>
            <span className="hidden sm:inline">·</span>
            <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-gold" /> Cancel anytime</span>
            <span className="hidden sm:inline">·</span>
            <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-gold" /> Free first class</span>
          </p>
        </section>

        {/* THE PROBLEM WE SOLVE */}
        <section className="py-20 bg-[#0d0d0d] border-y border-brand-border relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-center text-primary mb-16">
              Why Good Students Get Left Behind
            </h2>

            <div className="grid md:grid-cols-3 gap-6 mb-16 max-w-6xl mx-auto">
              {/* Card 1 */}
              <div className="bg-[#111111] p-8 border-l-4 border-l-gold rounded-r-2xl shadow-xl">
                <h3 className="text-xl font-bold text-primary mb-4">The classroom moves too fast</h3>
                <p className="text-muted-text leading-relaxed">
                  Your child understands 60% in class. The teacher moves on. That 40% gap quietly becomes 80% by exam time.
                </p>
              </div>

              {/* Card 2 */}
              <div className="bg-[#111111] p-8 border-l-4 border-l-gold rounded-r-2xl shadow-xl">
                <h3 className="text-xl font-bold text-primary mb-4">"Doubt bolta hai toh judge hote hain"</h3>
                <p className="text-muted-text leading-relaxed">
                  In a class of 40, asking a 'basic' question feels embarrassing. So students stay quiet. And stay confused.
                </p>
              </div>

              {/* Card 3 */}
              <div className="bg-[#111111] p-8 border-l-4 border-l-gold rounded-r-2xl shadow-xl">
                <h3 className="text-xl font-bold text-primary mb-4">Tuition centres are just more school</h3>
                <p className="text-muted-text leading-relaxed">
                  Batch coaching just repeats the same problems. No one is watching YOUR child's weak spots.
                </p>
              </div>
            </div>

            <p className="text-center text-2xl md:text-3xl font-bold text-gold max-w-3xl mx-auto leading-tight">
              1-on-1 tutoring fixes all three. Every session. Every time.
            </p>
          </div>
        </section>

        {/* HOW OUR SESSIONS WORK */}
        <section className="py-20 md:py-32 container mx-auto px-4 md:px-6 max-w-6xl">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-center text-primary mb-20">
            This Is Not Your Average Tuition
          </h2>

          <div className="relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-brand-border z-0" />

            <div className="grid md:grid-cols-4 gap-8 md:gap-4 relative z-10">
              {/* Step 1 */}
              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-2xl bg-ink border-2 border-gold flex items-center justify-center text-3xl font-display font-bold text-gold mb-6 shadow-[0_0_20px_rgba(212,175,55,0.15)]">
                  1
                </div>
                <h3 className="text-lg font-bold text-primary mb-3">We find where the gap is</h3>
                <p className="text-sm text-muted-text leading-relaxed px-2">
                  First session is diagnostic. We don't jump into syllabus. We find exactly where understanding broke down.
                </p>
              </div>

              {/* Step 2 */}
              <div className="flex flex-col items-center text-center mt-0 md:mt-12">
                <div className="w-24 h-24 rounded-2xl bg-ink border-2 border-gold flex items-center justify-center text-3xl font-display font-bold text-gold mb-6 shadow-[0_0_20px_rgba(212,175,55,0.15)]">
                  2
                </div>
                <h3 className="text-lg font-bold text-primary mb-3">We explain it the way THEY understand</h3>
                <p className="text-sm text-muted-text leading-relaxed px-2">
                  Every student has a style. Visual, logical, story-based. Your tutor adapts  not the student.
                </p>
              </div>

              {/* Step 3 */}
              <div className="flex flex-col items-center text-center mt-0 md:mt-24">
                <div className="w-24 h-24 rounded-2xl bg-ink border-2 border-gold flex items-center justify-center text-3xl font-display font-bold text-gold mb-6 shadow-[0_0_20px_rgba(212,175,55,0.15)]">
                  3
                </div>
                <h3 className="text-lg font-bold text-primary mb-3">We practice until it clicks</h3>
                <p className="text-sm text-muted-text leading-relaxed px-2">
                  Not 10 problems of the same type. Targeted practice on the exact weakness. Efficient, not exhausting.
                </p>
              </div>

              {/* Step 4 */}
              <div className="flex flex-col items-center text-center mt-0 md:mt-12">
                <div className="w-24 h-24 rounded-2xl bg-ink border-2 border-gold flex items-center justify-center text-3xl font-display font-bold text-gold mb-6 shadow-[0_0_20px_rgba(212,175,55,0.15)]">
                  4
                </div>
                <h3 className="text-lg font-bold text-primary mb-3">We track progress and share it with you</h3>
                <p className="text-sm text-muted-text leading-relaxed px-2">
                  Parents get a WhatsApp update after each session. No surprises at report card time.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SUBJECTS OFFERED */}
        <section className="py-20 bg-ink-card border-y border-brand-border">
          <div className="container mx-auto px-4 md:px-6 max-w-7xl">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-center text-primary mb-16">
              What Your Child Can Learn
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {subjects.map((subj, i) => (
                <SubjectCard key={i} {...subj} />
              ))}
            </div>
          </div>
        </section>

        {/* LIVE ONLINE FORMAT */}
        <section className="py-20 md:py-32 container mx-auto px-4 md:px-6 max-w-6xl">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-center text-primary mb-20">
            100% Online. Zero Compromise.
          </h2>

          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <p className="text-lg text-primary/90 mb-8 leading-relaxed">
                Every class is live, 1-on-1, on Zoom or Google Meet. Your child shares their screen, works problems live, and gets corrected in real time  not after the test.
              </p>

              <ul className="space-y-4">
                {[
                  "Live video session (Zoom / Google Meet)",
                  "Digital whiteboard for problem-solving",
                  "Session recording shared after class",
                  "WhatsApp doubt support between sessions",
                  "Monthly progress report to parents",
                  "Flexible scheduling  morning, evening, weekend"
                ].map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-6 h-6 text-gold shrink-0 mt-0.5" />
                    <span className="text-primary font-medium text-lg">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Visual Mockup Card */}
            <div className="bg-[#111111] border-2 border-brand-border rounded-2xl p-6 shadow-2xl relative overflow-hidden">
              <div className="absolute top-4 right-4 bg-red-500/20 text-red-500 border border-red-500/30 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 animate-pulse">
                <Play className="w-3 h-3 fill-current" /> LIVE
              </div>

              <div className="aspect-video bg-[#0a0a0a] rounded-xl border border-white/5 mb-6 relative overflow-hidden flex items-center justify-center group">
                <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(212,175,55,0.05)_50%,transparent_75%)] bg-[length:250%_250%] animate-gradient pointer-events-none" />
                {/* Fake Video Grid */}
                <div className="grid grid-cols-2 gap-4 w-full h-full p-4">
                  <div className="bg-[#1a1a1a] rounded-lg relative overflow-hidden border border-white/10 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center text-gold text-2xl font-bold">R</div>
                    <div className="absolute bottom-2 left-2 bg-black/60 px-2 py-1 rounded text-xs text-white backdrop-blur-sm">Tutor: Rahul Sir</div>
                  </div>
                  <div className="bg-[#1a1a1a] rounded-lg relative overflow-hidden border border-white/10 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 text-2xl font-bold">A</div>
                    <div className="absolute bottom-2 left-2 bg-black/60 px-2 py-1 rounded text-xs text-white backdrop-blur-sm flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> Ananya, Kanpur
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center pb-4 border-b border-white/10">
                  <div>
                    <h4 className="text-white font-bold text-lg">Mathematics  Class 9</h4>
                    <p className="text-muted-text text-sm">Quadratic Equations Practice</p>
                  </div>
                  <div className="text-gold font-mono font-bold bg-gold/10 px-3 py-1.5 rounded-lg border border-gold/20">
                    45:00
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* RESULTS / SOCIAL PROOF */}
        <section className="py-20 bg-[#0d0d0d] border-y border-brand-border">
          <div className="container mx-auto px-4 md:px-6 max-w-6xl">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-center text-primary mb-16">
              What Happens After a Few Weeks
            </h2>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-[#111111] p-8 border border-brand-border rounded-2xl relative overflow-hidden group hover:border-gold/30 transition-colors">
                <h4 className="text-xl font-bold text-primary mb-2">Priya, Class 10</h4>
                <p className="text-gold text-sm font-mono mb-6 pb-6 border-b border-brand-border">Lucknow</p>
                <div className="space-y-4">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-muted-text font-bold">Before</span>
                    <p className="text-primary font-medium">42 marks in Maths pre-board</p>
                  </div>
                  <div className="relative pl-4 border-l-2 border-gold">
                    <span className="text-xs uppercase tracking-wider text-gold font-bold">After</span>
                    <p className="text-primary font-bold text-lg">78 marks in boards  in 6 weeks of sessions</p>
                  </div>
                </div>
              </div>

              <div className="bg-[#111111] p-8 border border-brand-border rounded-2xl relative overflow-hidden group hover:border-gold/30 transition-colors">
                <h4 className="text-xl font-bold text-primary mb-2">Arjun, Class 9</h4>
                <p className="text-gold text-sm font-mono mb-6 pb-6 border-b border-brand-border">Kanpur</p>
                <div className="space-y-4">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-muted-text font-bold">Before</span>
                    <p className="text-primary font-medium">Failing Physics unit tests</p>
                  </div>
                  <div className="relative pl-4 border-l-2 border-gold">
                    <span className="text-xs uppercase tracking-wider text-gold font-bold">After</span>
                    <p className="text-primary font-bold text-lg">83% in final exam  concepts finally clear</p>
                  </div>
                </div>
              </div>

              <div className="bg-[#111111] p-8 border border-brand-border rounded-2xl relative overflow-hidden group hover:border-gold/30 transition-colors flex flex-col">
                <h4 className="text-xl font-bold text-primary mb-2">Mrs. Sharma</h4>
                <p className="text-gold text-sm font-mono mb-6 pb-6 border-b border-brand-border">Parent, Delhi</p>
                <blockquote className="mt-auto">
                  <p className="text-primary italic leading-relaxed text-lg">
                    "I was skeptical about online. But my daughter now actually looks FORWARD to her sessions. The tutor is incredible."
                  </p>
                </blockquote>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="py-20 md:py-32 container mx-auto px-4 md:px-6 max-w-3xl">
          <FAQAccordion title="Questions Parents Usually Ask" faqs={tuitionFaqs} />
        </section>

        {/* CTA BANNER */}
        <section className="container mx-auto px-4 md:px-6 pb-20">
          <div className="bg-ink border-2 border-gold rounded-3xl p-8 md:p-16 text-center max-w-5xl mx-auto shadow-[0_0_40px_rgba(212,175,55,0.15)] relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.15)_0%,transparent_70%)] pointer-events-none" />

            <h2 className="text-3xl md:text-5xl font-display font-bold text-primary mb-6 relative z-10">
              Still reading? Your child could be in their first free class by tomorrow.
            </h2>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10 relative z-10">
              <BookDemoModal>
                <button className="bg-gold hover:bg-gold-light text-ink font-bold h-14 px-8 rounded-lg w-full sm:w-auto transition-colors text-lg">
                  Book Free Demo  It's Free
                </button>
              </BookDemoModal>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="border border-brand-border bg-ink-card hover:bg-[#25D366]/10 hover:text-[#25D366] hover:border-[#25D366]/50 text-primary font-bold h-14 px-8 rounded-lg w-full sm:w-auto flex items-center justify-center transition-colors text-lg">
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
