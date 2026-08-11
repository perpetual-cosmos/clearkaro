import { Metadata } from "next";
import Image from "next/image";
import { generatePageMetadata } from "@/lib/utils/metadata";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { generateOrganizationSchema, generateFounderPersonSchema, generateBreadcrumbSchema } from "@/lib/schema/jsonld";
import TutorCard from "@/components/shared/TutorCard";
import BookDemoModal from "@/components/shared/BookDemoModal";
import { ShieldCheck, MonitorPlay, Clock, FileVideo, MessageSquare, RefreshCw } from "lucide-react";
import { WHATSAPP_LINK } from "@/lib/constants/contact";
import { SITE_URL } from "@/lib/constants/site";

export const metadata: Metadata = generatePageMetadata({
  title: "About ClearKaro & Founder Tarun Singh | Online Tutoring India",
  description: "ClearKaro was founded by Tarun Singh, a B.Tech graduate from Kanpur. Learn about our mission to provide 1-on-1 personalized online tutoring for every student in India — coding, maths, science & more.",
  path: "/about",
});

export default function AboutPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "About", url: `${SITE_URL}/about` },
  ]);

  const tutors = [
    {
      name: "Rahul Singh",
      subject: "Mathematics, Class 9–10",
      qualification: "B.Tech, IET Lucknow | 4 years experience",
      quote: "I love the moment a student says 'ohhhh THAT'S why.'",
      rating: 5.0,
      sessionCount: "800+"
    },
    {
      name: "Anjali Verma",
      subject: "Physics & Science",
      qualification: "M.Sc Physics, DU | 5 years experience",
      quote: "Physics isn't hard once you see it happening in real life around you.",
      rating: 4.9,
      sessionCount: "1200+"
    },
    {
      name: "Siddharth J.",
      subject: "Full Stack Coding",
      qualification: "Senior Dev, Ex-Zomato | 3 years teaching",
      quote: "Code is just logic written down. If you can think, you can code.",
      rating: 5.0,
      sessionCount: "450+"
    }
  ];

  return (
    <>
      <SchemaMarkup schema={generateOrganizationSchema()} />
      <SchemaMarkup schema={generateFounderPersonSchema()} />
      <SchemaMarkup schema={breadcrumbSchema} />
      <main className="min-h-screen pt-24 pb-16">
        {/* OPENING STATEMENT */}
        <section className="container mx-auto px-4 md:px-6 pt-12 lg:pt-20 pb-16 text-center">
          <blockquote className="max-w-4xl mx-auto mb-10">
            <p className="text-3xl md:text-5xl font-display font-bold text-primary leading-tight">
              "Every student who 'failed' maths was let down by a system  <span className="text-gold">not by their brain.</span>"
            </p>
          </blockquote>
          <h1 className="text-xl md:text-2xl font-bold text-muted-text uppercase tracking-widest font-mono">
            ClearKaro: Built by Tarun Singh. Built for Every Student.
          </h1>
        </section>


        {/* ORIGIN STORY */}
        <section className="py-20 bg-ink-card border-y border-brand-border">
          <div className="container mx-auto px-4 md:px-6 max-w-6xl">
            <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-8">Why This Exists</h2>
                <div className="space-y-6 text-lg text-muted-text leading-relaxed">
                  <p>
                    "I grew up in Kanpur. I watched smart kids lose confidence in subjects they could have mastered  not because they weren't capable, but because no one ever sat with them and said 'let me show you exactly where you got confused.'"
                  </p>
                  <p>
                    "Batch coaching doesn't do that. School can't do that. But one good tutor, focused entirely on one student, absolutely can."
                  </p>
                  <p className="text-primary font-medium">
                    "That's what we built. Not a platform. A promise. The promise that every student who comes here will get the kind of attention that changes how they feel about learning  permanently."
                  </p>
                </div>
              </div>

              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-brand-border bg-[#111] shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                <div className="absolute bottom-8 left-8 z-20">
                  <p className="text-gold font-mono text-sm mb-1 uppercase tracking-widest">Founder</p>
                  <h3 className="text-2xl font-bold text-white">Tarun Singh</h3>
                </div>
                {/* Founder Photo */}
                <Image
                  src="/tarunsinghmod.png"
                  alt="Tarun Singh - Founder of ClearKaro"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-all duration-500"
                />
              </div>
            </div>
          </div>
        </section>

        {/* DIFFERENTIATORS */}
        <section className="py-20 md:py-32 container mx-auto px-4 md:px-6 max-w-6xl">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-center text-primary mb-6">
            We're Not Vedantu. We're Not Byju's.
          </h2>
          <p className="text-center text-lg text-muted-text mb-16">
            And we say that with respect  they're good at scale. <span className="text-gold font-medium">We're good at personal.</span>
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[#111111] p-8 border border-brand-border rounded-2xl hover:border-gold/30 transition-colors shadow-xl">
              <h3 className="text-xl font-bold text-primary mb-4">We're small by design</h3>
              <p className="text-muted-text leading-relaxed">
                We keep our student-to-tutor ratio tight. You'll always have the same tutor. They'll know your child's patterns, not just their name.
              </p>
            </div>

            <div className="bg-[#111111] p-8 border border-brand-border rounded-2xl hover:border-gold/30 transition-colors shadow-xl">
              <h3 className="text-xl font-bold text-primary mb-4">Our tutors are chosen, not collected</h3>
              <p className="text-muted-text leading-relaxed">
                We don't onboard 500 tutors and hope for the best. Every tutor on this platform has been vetted  qualification, communication, teaching style.
              </p>
            </div>

            <div className="bg-[#111111] p-8 border border-brand-border rounded-2xl hover:border-gold/30 transition-colors shadow-xl">
              <h3 className="text-xl font-bold text-primary mb-4">We measure success differently</h3>
              <p className="text-muted-text leading-relaxed">
                Not just marks. Confidence. The moment a student stops avoiding a subject and starts engaging with it  that's the real result we're after.
              </p>
            </div>
          </div>
        </section>

        {/* MISSION CARD */}
        <section className="container mx-auto px-4 md:px-6 mb-20">
          <div className="bg-ink border-2 border-gold rounded-3xl p-10 md:p-16 text-center max-w-5xl mx-auto shadow-[0_0_40px_rgba(212,175,55,0.1)] relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gold" />
            <h3 className="text-2xl md:text-4xl font-display font-bold text-primary leading-tight">
              "Our mission is simple: Make 1-on-1 quality education accessible to every Indian student  regardless of city, income, or board. <span className="text-gold">Not someday. Right now.</span>"
            </h3>
          </div>
        </section>

        {/* TEACHING PHILOSOPHY */}
        <section className="py-20 bg-ink-card border-y border-brand-border">
          <div className="container mx-auto px-4 md:px-6 max-w-6xl">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-center text-primary mb-20">
              Our Teaching Philosophy
            </h2>

            <div className="grid md:grid-cols-2 gap-x-12 gap-y-16">
              <div className="flex gap-6">
                <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center shrink-0 border border-gold/20">
                  <span className="text-gold font-display font-bold text-2xl">01</span>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-primary mb-3">Concepts before Content</h4>
                  <p className="text-muted-text leading-relaxed">
                    We never start a topic with a definition. We start with a question  one the student can already intuitively answer. Then we formalise it.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center shrink-0 border border-gold/20">
                  <span className="text-gold font-display font-bold text-2xl">02</span>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-primary mb-3">Confusion is data, not failure</h4>
                  <p className="text-muted-text leading-relaxed">
                    When a student gets something wrong, that's not a problem. That's information. We use it to find exactly where the understanding broke down  and fix it there.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center shrink-0 border border-gold/20">
                  <span className="text-gold font-display font-bold text-2xl">03</span>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-primary mb-3">Pace is personal</h4>
                  <p className="text-muted-text leading-relaxed">
                    Some students need 10 minutes on a concept. Some need 40. In our sessions, the student sets the pace. Not the syllabus. Not the calendar.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center shrink-0 border border-gold/20">
                  <span className="text-gold font-display font-bold text-2xl">04</span>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-primary mb-3">Progress must be visible</h4>
                  <p className="text-muted-text leading-relaxed">
                    Students need to feel themselves getting better. We design sessions so they end on a win  a problem solved, a concept that clicked.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TEAM / TUTORS PREVIEW */}
        <section className="py-20 md:py-32 container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-primary mb-4">The People Behind Every Session</h2>
            <p className="text-lg text-muted-text">Not AI. Not recorded videos. Actual humans who genuinely enjoy teaching.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {tutors.map((tutor, i) => (
              <TutorCard key={i} {...tutor} />
            ))}
          </div>
        </section>

        {/* PLATFORM INFO */}
        <section className="py-20 bg-[#0d0d0d] border-y border-brand-border">
          <div className="container mx-auto px-4 md:px-6 max-w-4xl text-center">
            <h2 className="text-3xl font-display font-bold text-primary mb-12">How Sessions Actually Work</h2>
            <div className="grid sm:grid-cols-2 gap-8 text-left">
              <div className="bg-[#111111] p-6 rounded-2xl border border-brand-border">
                <ul className="space-y-4 text-primary/90">
                  <li className="flex justify-between"><span>Platform</span> <span className="text-gold font-medium">Zoom / Google Meet</span></li>
                  <li className="flex justify-between"><span>Session length</span> <span className="text-gold font-medium">45–60 minutes</span></li>
                  <li className="flex justify-between"><span>Recording</span> <span className="text-gold font-medium">Yes, on WhatsApp</span></li>
                  <li className="flex justify-between"><span>Doubt support</span> <span className="text-gold font-medium">WhatsApp (24-hr)</span></li>
                </ul>
              </div>
              <div className="bg-[#111111] p-6 rounded-2xl border border-brand-border">
                <ul className="space-y-4 text-primary/90">
                  <li className="flex justify-between"><span>Frequency</span> <span className="text-gold font-medium">2–4x per week</span></li>
                  <li className="flex justify-between"><span>Scheduling</span> <span className="text-gold font-medium">Fully flexible</span></li>
                  <li className="flex justify-between"><span>Languages</span> <span className="text-gold font-medium">Hindi, English</span></li>
                  <li className="flex justify-between"><span>Refunds</span> <span className="text-gold font-medium">Full, if not satisfied</span></li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* TRUST SECTION */}
        <section className="py-20 md:py-32 container mx-auto px-4 md:px-6 max-w-6xl">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-center text-primary mb-16">Why Parents Trust Us</h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center p-6">
              <ShieldCheck className="w-12 h-12 text-gold mb-4" />
              <h4 className="text-lg font-bold text-primary mb-2">Tutor verification</h4>
              <p className="text-sm text-muted-text">Stringent background and qualification checks.</p>
            </div>

            <div className="flex flex-col items-center text-center p-6">
              <FileVideo className="w-12 h-12 text-gold mb-4" />
              <h4 className="text-lg font-bold text-primary mb-2">Session recordings</h4>
              <p className="text-sm text-muted-text">Available for parents to review at any time.</p>
            </div>

            <div className="flex flex-col items-center text-center p-6">
              <RefreshCw className="w-12 h-12 text-gold mb-4" />
              <h4 className="text-lg font-bold text-primary mb-2">Free tutor replacement</h4>
              <p className="text-sm text-muted-text">No questions asked if the fit isn't right.</p>
            </div>

            <div className="flex flex-col items-center text-center p-6">
              <MessageSquare className="w-12 h-12 text-gold mb-4" />
              <h4 className="text-lg font-bold text-primary mb-2">Weekly updates</h4>
              <p className="text-sm text-muted-text">Progress reports shared directly on WhatsApp.</p>
            </div>

            <div className="flex flex-col items-center text-center p-6">
              <Clock className="w-12 h-12 text-gold mb-4" />
              <h4 className="text-lg font-bold text-primary mb-2">No lock-ins</h4>
              <p className="text-sm text-muted-text">Pay monthly. Cancel anytime with notice.</p>
            </div>

            <div className="flex flex-col items-center text-center p-6">
              <ShieldCheck className="w-12 h-12 text-gold mb-4" />
              <h4 className="text-lg font-bold text-primary mb-2">Safety first</h4>
              <p className="text-sm text-muted-text">Secure 1-on-1 virtual classrooms for all sessions.</p>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="container mx-auto px-4 md:px-6 pb-20">
          <div className="bg-ink-card border border-brand-border rounded-3xl p-12 md:p-20 text-center max-w-5xl mx-auto shadow-2xl relative overflow-hidden">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-primary mb-8 max-w-3xl mx-auto">
              Give us one free class to prove why this is different.
            </h2>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <BookDemoModal>
                <button className="bg-gold hover:bg-gold-light text-ink font-bold h-14 px-10 rounded-lg transition-colors text-lg">
                  Book Free Demo Class
                </button>
              </BookDemoModal>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="border border-gold text-gold hover:bg-gold/10 font-bold h-14 px-10 rounded-lg flex items-center justify-center transition-colors text-lg">
                WhatsApp Us Directly
              </a>
            </div>
            <p className="mt-6 text-sm text-muted-text font-mono uppercase tracking-widest">
              We'll respond within 2 hours. Always.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
