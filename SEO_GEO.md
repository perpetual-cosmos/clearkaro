Project: SEO & GEO optimization for ClearKaro (clearkaro.vercel.app) — a Next.js tutoring website founded by Tarun Singh.

Tech Stack: Next.js 16 App Router, React 19, TypeScript, Tailwind v4, shadcn/ui, Framer Motion. All schema uses next/script via a SchemaMarkup component.

TASK 1 — Fix broken schema injection in science page

File: app/tuition/science/page.tsx

Line 30 has a merge error — it reads:

<SchemaMarkup schema={breadcrumbSchema} /> className="min-h-screen pt-24 pb-16">

Fix it so the JSX reads correctly:

tsx
<SchemaMarkup schema={courseSchema} />
<SchemaMarkup schema={breadcrumbSchema} />

<main className="min-h-screen pt-24 pb-16">
TASK 2 — Expand lib/schema/jsonld.ts

Add these five new exported functions to the file (append after existing exports):

A. generateFounderPersonSchema() — Schema.org Person for Tarun Singh:

@type: Person
name: "Tarun Singh"
jobTitle: "Founder & Coding Tutor"
description: "Tarun Singh is a B.Tech graduate and the founder of ClearKaro, an online tutoring platform based in Kanpur, Uttar Pradesh. He specializes in programming education, coding mentorship, and personalized academic tuition for school and college students across India."
url: "https://clearkaro.vercel.app/about"
image: "https://clearkaro.vercel.app/tarunsinghmod.png"
alumniOf: EducationalOrganization with name "B.Tech Engineering College"
knowsAbout: array — ["Programming","Coding","Python","Java","C++","MERN Stack","Mathematics","Physics","Computer Science","Online Tutoring","Placement Preparation","Coding Interview Preparation"]
hasOccupation: Occupation — name "Online Tutor and Coding Mentor", occupationalCategory "Education", skills "Programming, Mathematics, Physics, Online Teaching"
worksFor: EducationalOrganization — name "ClearKaro", url "https://clearkaro.vercel.app"
address: PostalAddress — addressLocality "Kanpur", addressRegion "Uttar Pradesh", addressCountry "IN"
sameAs: ["https://clearkaro.vercel.app","https://clearkaro.vercel.app/about"]

B. generateWebSiteSchema() — Schema.org WebSite:

name: "ClearKaro", url: "https://clearkaro.vercel.app"
inLanguage: ["en-IN","hi"]
publisher: EducationalOrganization — name "ClearKaro"
potentialAction: SearchAction with urlTemplate "https://clearkaro.vercel.app/search?q={search_term_string}" and query-input: "required name=search_term_string"

C. generateServiceSchema(service: { name, description, url, audience }) — Schema.org Service:

provider: EducationalOrganization ClearKaro
areaServed: Country India
availableChannel: ServiceChannel with serviceType "Online"
audience: Audience with audienceType from param
serviceType: "Online Tutoring"

D. generateBreadcrumbSchema(breadcrumbs: { name: string; url: string }[]) — Schema.org BreadcrumbList:

maps each item to ListItem with position (1-indexed), name, and item (url)

E. Improve generateOrganizationSchema() — replace existing with:

@type: "EducationalOrganization"
logo: ImageObject with url "https://clearkaro.vercel.app/logo.png", width 512, height 512
description: "ClearKaro is an online tutoring platform founded by Tarun Singh (B.Tech graduate) offering 1-on-1 personalized coding and academic tuition for school and college students across India. Subjects include Mathematics, Science, Physics, Chemistry, Biology, Python, Java, C++, and MERN Stack."
foundingLocation: Place with name "Kanpur, Uttar Pradesh, India"
address: PostalAddress — addressLocality "Kanpur", addressRegion "Uttar Pradesh", addressCountry "IN"
areaServed: Country India
availableChannel: ServiceChannel — serviceType "Online", serviceUrl "https://clearkaro.vercel.app"
knowsAbout: array of all teaching subjects (Maths, Physics, Science, Chemistry, Biology, Python, Java, C++, MERN Stack, CBSE, UP Board, Coding for Students, Placement Preparation)
Keep existing sameAs array
TASK 3 — Update app/layout.tsx

A. Add these imports:

tsx
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { generateWebSiteSchema, generateFounderPersonSchema } from "@/lib/schema/jsonld";

B. Replace the metadata export with:

tsx
export const metadata: Metadata = {
  title: {
    default: "ClearKaro | 1-on-1 Online Coding & Tuition for Students in India",
    template: "%s | ClearKaro",
  },
  description: "Personalized 1-on-1 online coding and academic tuition for school and college students across India. Learn Python, Java, C++, MERN Stack, Maths, Science & Physics with expert tutors. Free demo class available.",
  metadataBase: new URL("https://clearkaro.vercel.app"),
  alternates: { canonical: "/" },
  keywords: ["online tuition India","1-on-1 coding classes","personalized tutoring","maths tutor India","physics tutor India","coding tutor India","Python classes for students","Java tutor","online learning India","ClearKaro","Tarun Singh tutor"],
  authors: [{ name: "Tarun Singh", url: "https://clearkaro.vercel.app/about" }],
  creator: "Tarun Singh",
  publisher: "ClearKaro",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://clearkaro.vercel.app",
    siteName: "ClearKaro",
    title: "ClearKaro | 1-on-1 Online Coding & Tuition for Students in India",
    description: "Personalized 1-on-1 online coding and academic tuition for school and college students. Python, Java, C++, MERN, Maths, Science & Physics. Free demo class.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "ClearKaro - India's Most Personal Online Classroom" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ClearKaro | 1-on-1 Online Coding & Tuition for Students",
    description: "Personalized 1-on-1 online coding and tuition for school and college students across India. Free demo class available.",
    images: ["/og-image.jpg"],
  },
};

C. Inside <body>, before <BackgroundPattern />, add:

tsx
<SchemaMarkup schema={generateWebSiteSchema()} />
<SchemaMarkup schema={generateFounderPersonSchema()} />
TASK 4 — Update app/page.tsx (Homepage)

A. Add generateFAQSchema to the jsonld import.

B. Add a metadata export:

tsx
export const metadata: Metadata = {
  title: "ClearKaro | 1-on-1 Online Coding & Tuition for Students in India",
  description: "Personalized 1-on-1 online coding and academic tuition for school and college students across India. Learn Python, Java, C++, MERN Stack, Maths, Science & Physics. Free demo class — no commitment.",
  alternates: { canonical: "https://clearkaro.vercel.app" },
};

C. Add <SchemaMarkup schema={generateFAQSchema(faqs)} /> alongside the existing OrganizationSchema SchemaMarkup.

D. Add aria-label="Frequently Asked Questions" to the FAQ <section>.

E. Add a descriptive subtitle paragraph inside the FAQ section header div, after the <h2>:

tsx
<p className="text-muted-text mt-3 text-base max-w-xl mx-auto">
  Everything you need to know about ClearKaro's 1-on-1 online tutoring — before you book your free demo.
</p>
TASK 5 — Update app/about/page.tsx

A. Import generateFounderPersonSchema and generateBreadcrumbSchema alongside existing jsonld imports.

B. Change metadata:

title: "About ClearKaro & Founder Tarun Singh | Online Tutoring India"
description: "ClearKaro was founded by Tarun Singh, a B.Tech graduate from Kanpur. Learn about our mission to provide 1-on-1 personalized online tutoring for every student in India — coding, maths, science & more."

C. Inside the page function, before the return, add:

tsx
const breadcrumbSchema = generateBreadcrumbSchema([
  { name: "Home", url: "https://clearkaro.vercel.app" },
  { name: "About", url: "https://clearkaro.vercel.app/about" },
]);

D. Add to JSX alongside existing SchemaMarkup:

tsx
<SchemaMarkup schema={generateFounderPersonSchema()} />
<SchemaMarkup schema={breadcrumbSchema} />

E. Change the <h1> text from "We Built What We Wish Had Existed." to "ClearKaro: Built by Tarun Singh. Built for Every Student."

TASK 6 — Update app/coding/page.tsx

A. Import generateServiceSchema and generateBreadcrumbSchema from jsonld.

B. Change metadata:

title: "1-on-1 Online Coding Classes India | Python, Java, C++, MERN Stack"
description: "Learn coding with a personal online tutor. 1-on-1 classes for school and college students. Python, Java, C++, MERN Stack. Start with a free demo class — taught by expert tutors at ClearKaro."

C. Inside the page function add:

tsx
const serviceSchema = generateServiceSchema({
  name: "1-on-1 Online Coding Classes",
  description: "Personalized one-on-one online coding classes for school and college students across India. Learn Python, Java, C++, and MERN Stack with expert tutors.",
  url: "https://clearkaro.vercel.app/coding",
  audience: "School and College Students",
});
const breadcrumbSchema = generateBreadcrumbSchema([
  { name: "Home", url: "https://clearkaro.vercel.app" },
  { name: "Coding", url: "https://clearkaro.vercel.app/coding" },
]);

D. Add both to JSX alongside existing SchemaMarkup.

TASK 7 — Update app/tuition/page.tsx

A. Import generateServiceSchema and generateBreadcrumbSchema.

B. Change metadata:

title: "Online Tuition for Class 5–10 | Maths, Science, Physics | 1-on-1"
description: "Personalized 1-on-1 online tuition for students in Class 5 to 10. Expert tutors for Maths, Science, Physics, Chemistry, and Biology. CBSE & UP Board. Book a free demo class today."

C. Add inside page function:

tsx
const serviceSchema = generateServiceSchema({
  name: "1-on-1 Online Tuition for School Students",
  description: "Personalized online tuition for students in Class 5–10. Subjects include Mathematics, Science, Physics, Chemistry, and Biology. Live 1-on-1 sessions via Zoom/Google Meet.",
  url: "https://clearkaro.vercel.app/tuition",
  audience: "School Students Class 5 to 10",
});
const breadcrumbSchema = generateBreadcrumbSchema([
  { name: "Home", url: "https://clearkaro.vercel.app" },
  { name: "Tuition", url: "https://clearkaro.vercel.app/tuition" },
]);

D. Add both to JSX.

TASK 8 — Update app/tuition/physics/page.tsx

A. Import generateBreadcrumbSchema alongside generateCourseSchema.

B. Change metadata:

title: "Online Physics Tuition for Class 9–10 | 1-on-1 Expert Tutors"
description: "1-on-1 online physics tuition for Class 9 and 10 students (CBSE & UP Board). Force, motion, electricity, light — made genuinely clear. Book a free demo class today."

C. Improve course schema description: "Personalized physics tuition for Class 9 and 10 students covering force, motion, electricity, light, and more. CBSE and UP Board curriculum."

D. Add breadcrumb:

tsx
const breadcrumbSchema = generateBreadcrumbSchema([
  { name: "Home", url: "https://clearkaro.vercel.app" },
  { name: "Tuition", url: "https://clearkaro.vercel.app/tuition" },
  { name: "Physics", url: "https://clearkaro.vercel.app/tuition/physics" },
]);

And add <SchemaMarkup schema={breadcrumbSchema} /> to JSX.

TASK 9 — Update app/tuition/maths/page.tsx

Same pattern as physics:

A. Import generateBreadcrumbSchema.

B. Change metadata:

title: "Online Maths Tuition for Class 5–10 | 1-on-1 Expert Tutors"
description: "Personalized 1-on-1 online maths tuition for Class 5 to 10 students (CBSE & UP Board). Algebra, geometry, arithmetic — taught with logic, not memorization. Free demo class available."

C. Improve course schema description: "Personalized maths classes for school students (Class 5–10) focusing on conceptual clarity and logical problem solving. CBSE and UP Board curriculum."

D. Add breadcrumb:

tsx
const breadcrumbSchema = generateBreadcrumbSchema([
  { name: "Home", url: "https://clearkaro.vercel.app" },
  { name: "Tuition", url: "https://clearkaro.vercel.app/tuition" },
  { name: "Mathematics", url: "https://clearkaro.vercel.app/tuition/maths" },
]);
TASK 10 — Update app/tuition/science/page.tsx

A. Import generateBreadcrumbSchema (already done).

B. Change metadata:

title: "Online Science Tuition for Class 5–8 | 1-on-1 Expert Tutors"
description: "Personalized 1-on-1 online science tuition for Class 5 to 8 students (CBSE & UP Board). Physics, Chemistry, Biology concepts made visual and logical. Book a free demo class."

C. Improve course schema description: "Curiosity-first approach to school science for Class 5–8 students. Covers Physics, Chemistry, and Biology topics from NCERT, CBSE and UP Board curricula."

D. Add:

tsx
const breadcrumbSchema = generateBreadcrumbSchema([
  { name: "Home", url: "https://clearkaro.vercel.app" },
  { name: "Tuition", url: "https://clearkaro.vercel.app/tuition" },
  { name: "Science", url: "https://clearkaro.vercel.app/tuition/science" },
]);

And inject <SchemaMarkup schema={breadcrumbSchema} /> alongside existing course schema markup.

E. Fix the broken JSX on line 30 — it should be:

tsx
<SchemaMarkup schema={courseSchema} />
<SchemaMarkup schema={breadcrumbSchema} />

<main className="min-h-screen pt-24 pb-16">
TASK 11 — Create new page app/interview-prep/page.tsx

This page is linked from the footer nav but doesn't exist (404 error). Create a full page with:

Metadata:

title: "Coding Interview & Placement Preparation | 1-on-1 Online Coaching"
description: "Crack campus placements and coding interviews with personalized 1-on-1 preparation. Data structures, algorithms, OOPs, system design basics, and mock interviews. Ideal for B.Tech and college students."
path: /interview-prep

Schemas to inject:

generateServiceSchema — name "1-on-1 Coding Interview and Placement Preparation", audience "B.Tech and College Students preparing for placements", url "https://clearkaro.vercel.app/interview-prep"
generateFAQSchema — with 5 FAQs:
Q: "Who is this placement preparation course for?" A: "B.Tech students, college students, and final-year undergraduates preparing for campus placements and software developer roles."
Q: "What topics are covered?" A: Data Structures (arrays, linked lists, trees, graphs, stacks, queues), Algorithms (sorting, searching, dynamic programming, recursion), OOP, time/space complexity, coding problem-solving strategies, and mock technical interviews.
Q: "Which programming language for placement prep?" A: Most students use Java or C++. Python is also accepted. We help with whichever language you choose.
Q: "How is this different from LeetCode self-study?" A: Platforms give problems but not personalized guidance when you're stuck. 1-on-1 sessions identify exactly where your understanding breaks and fix it.
Q: "How long to be placement-ready?" A: With 3–4 sessions/week, most students build strong DSA foundations in 3–4 months. We personalize the roadmap.
generateBreadcrumbSchema — Home → Coding → Interview Prep

Page sections:

Hero — H1: "Crack Coding Interviews. Not Because You Got Lucky." with subtitle about B.Tech/college placement prep, plus BookDemoModal and WhatsApp CTA buttons
OnlineFormatStrip component (already exists)
"Who This Is For" section — two-column grid: left has 5 bullet checkmarks (B.Tech 2nd/3rd/final year, targeting SDE roles, know basic coding but stuck on DSA, tried LeetCode alone, 3–6 months before placements), right has a dark card about the real problem with self-study
"What We Cover" — 4-card grid using Lucide icons: Layers (Data Structures), BrainCircuit (Algorithms), Code2 (Core Concepts: OOP, complexity, language), Target (Interview Skills: mock interviews, communication, whiteboard)
"Our Preparation Approach" — 3-step horizontal layout: Step 01 Assess, Step 02 Roadmap, Step 03 Practice with mentoring
FAQ section — using <FAQAccordion faqs={prepFaqs} />
Final CTA — dark card with "Your placement season is closer than you think.", BookDemoModal button, WhatsApp link

Use only existing components: BookDemoModal, OnlineFormatStrip, FAQAccordion, SchemaMarkup. Import WHATSAPP_LINK from @/lib/constants/contact. Import Lucide icons from lucide-react. Match the dark card style (bg-[#111] border border-brand-border rounded-2xl) used throughout the site.

TASK 12 — Update app/sitemap.ts

Replace the static pages array with refined priorities:

tsx
const staticPages = [
  { route: '', priority: 1.0 },
  { route: '/tuition', priority: 0.95 },
  { route: '/coding', priority: 0.95 },
  { route: '/interview-prep', priority: 0.9 },
  { route: '/about', priority: 0.85 },
  { route: '/pricing', priority: 0.85 },
  { route: '/book-demo', priority: 0.85 },
  { route: '/locations', priority: 0.75 },
  { route: '/resources', priority: 0.7 },
  { route: '/reviews', priority: 0.7 },
].map(({ route, priority }) => ({
  url: `${baseUrl}${route}`,
  lastModified: new Date(),
  changeFrequency: 'weekly' as const,
  priority,
}));
TASK 13 — Apply breadcrumb + metadata improvements to remaining coding pages

For each of these files, follow the same pattern (import generateBreadcrumbSchema, add variable, inject SchemaMarkup):

app/coding/java/page.tsx:

title: "1-on-1 Online Java Classes | OOP & Placement Preparation"
description: "Learn Java with a personal tutor. OOP concepts, data structures, and interview preparation for school and college students. Book a free demo class."
breadcrumb: Home → Coding → Java

app/coding/python/page.tsx:

title: "1-on-1 Online Python Classes | Beginner to Advanced"
description: "Learn Python programming with a personal online tutor. Beginner-friendly classes for school and college students. Projects, logic building, and real skills. Free demo class."
breadcrumb: Home → Coding → Python

app/coding/cpp/page.tsx:

title: "1-on-1 Online C++ Classes | Programming Fundamentals"
description: "Master C++ with a personal tutor. Programming fundamentals, problem solving, and interview preparation. For school and college students. Free demo class available."
breadcrumb: Home → Coding → C++

app/coding/mern-stack/page.tsx:

title: "1-on-1 MERN Stack Course Online | Full Stack Web Development"
description: "Learn full stack web development with MongoDB, Express, React, and Node.js. 1-on-1 personalized coaching for college students. Portfolio-first approach. Free demo class."
breadcrumb: Home → Coding → MERN Stack

app/coding/for-students/page.tsx:

title: "Coding for School Students (Class 6–10) | Real Programming Classes"
description: "1-on-1 real coding classes for school students in Class 6–10. Python, C++, or Java — not drag-and-drop. Logic building and genuine programming skills. Free demo class."
breadcrumb: Home → Coding → Coding for School Students
TASK 14 — Update app/tuition/chemistry/page.tsx and app/tuition/biology/page.tsx

Same pattern — import generateBreadcrumbSchema, improve metadata, add breadcrumb schema.

Chemistry:

title: "Online Chemistry Tuition for Class 9–10 | 1-on-1 Expert Tutors"
description: "Personalized 1-on-1 online chemistry tuition for Class 9 and 10 students. Equations, reactions, periodic table — made logical and clear. CBSE & UP Board. Free demo."

Biology:

title: "Online Biology Tuition for Class 9–10 | 1-on-1 Expert Tutors"
description: "Personalized 1-on-1 online biology tuition for Class 9 and 10 students. Life processes, cells, reproduction — understood, not memorized. CBSE & UP Board. Free demo."
TASK 15 — Improve app/locations/[city]/page.tsx — breadcrumb schema

Import generateBreadcrumbSchema. Inside generateMetadata, it already has access to city slug. Add breadcrumb schema generation inside CityPage:

tsx
const breadcrumbSchema = generateBreadcrumbSchema([
  { name: "Home", url: "https://clearkaro.vercel.app" },
  { name: "Locations", url: "https://clearkaro.vercel.app/locations" },
  { name: city.name, url: `https://clearkaro.vercel.app/locations/${city.slug}` },
]);

And inject <SchemaMarkup schema={breadcrumbSchema} /> alongside existing schemas.

TASK 16 — Improve app/pricing/page.tsx metadata
title: "Pricing | Transparent 1-on-1 Online Tuition & Coding Fees"
description: "Honest, transparent pricing for 1-on-1 online tuition at ClearKaro. Doubt sessions from ₹300/hr. School subject plans from ₹5,000/month. No hidden fees. First demo class is free."

Add breadcrumb:

tsx
const breadcrumbSchema = generateBreadcrumbSchema([
  { name: "Home", url: "https://clearkaro.vercel.app" },
  { name: "Pricing", url: "https://clearkaro.vercel.app/pricing" },
]);
AFTER ALL TASKS — Run a build
bash
npm run build

Fix any TypeScript or import errors. The build must succeed cleanly. Do not change any visual UI, component structure, routing logic, or animation behavior.

WHAT NOT TO DO
Do not redesign any page
Do not remove any existing content or components
Do not invent qualifications, reviews, ratings, or testimonials
Do not add fake AggregateRating schema
Do not keyword-stuff any copy
Do not add new npm packages
Do not change Tailwind classes or visual styling