You are a senior Next.js developer and UI/UX designer. Build a complete, 
production-ready tutoring platform website using Next.js 14 (App Router), 
Tailwind CSS, and Framer Motion.

═══════════════════════════════════════
BRAND & THEME
═══════════════════════════════════════
Name: [ClearKaro / TutorDesk — pick one]
Theme: Premium Black + Gold
- Primary background: #0a0a0a (near black)
- Card surfaces: #111111
- Gold accent: #D4AF37
- Gold light: #F5D06B
- Gold muted: #8B6914
- Text primary: #F5F5F0
- Text muted: #6B7280
- Border: rgba(212, 175, 55, 0.15)

Typography:
- Display/Headings: Syne (Google Fonts) — bold, geometric
- Body: DM Sans — clean, readable
- Mono/tags: DM Mono

Design language: Editorial luxury meets edtech. Think Bloomberg 
Intelligence meets a premium Indian coaching brand. No purple 
gradients. No generic SaaS look. Gold accents are surgical — 
used only for CTAs, highlights, and borders.

═══════════════════════════════════════
TECH STACK
═══════════════════════════════════════
- Next.js 14 (App Router, /app directory)
- TypeScript
- Tailwind CSS (custom config with brand tokens)
- Framer Motion (page transitions + scroll animations)
- Shadcn/ui (for form components only)
- React Hook Form + Zod (demo booking form validation)
- next/image (all images optimized)
- next/font (Syne + DM Sans loaded via next/font/google)
- Lucide React (icons)

SEO Setup (Critical):
- next/metadata API on every page
- Dynamic metadata per route (title, description, OG image)
- JSON-LD schema markup components:
  • EducationalOrganization schema on home
  • Course schema on each course page
  • LocalBusiness schema on city pages
  • FAQPage schema on pages with FAQs
  • Review schema on testimonials section
- sitemap.xml generated via app/sitemap.ts
- robots.txt via app/robots.ts
- Canonical URLs on all pages
- hreflang="en-IN" in layout

═══════════════════════════════════════
FOLDER STRUCTURE
═══════════════════════════════════════
app/
├── layout.tsx                  # Root layout, fonts, metadata
├── page.tsx                    # Homepage
├── sitemap.ts                  # Auto-generated sitemap
├── robots.ts
│
├── tuition/
│   ├── page.tsx                # School subjects hub
│   ├── [class]/
│   │   └── page.tsx            # Dynamic: class-5 to class-10
│   ├── maths/page.tsx
│   ├── science/page.tsx
│   ├── physics/page.tsx
│   ├── chemistry/page.tsx
│   ├── biology/page.tsx
│   └── doubt-solving/page.tsx
│
├── coding/
│   ├── page.tsx                # Coding hub
│   ├── cpp/page.tsx
│   ├── java/page.tsx
│   ├── python/page.tsx
│   ├── mern-stack/page.tsx
│   └── for-students/page.tsx
│
├── interview-prep/
│   ├── page.tsx
│   ├── technical/page.tsx
│   ├── dsa/page.tsx
│   └── mock-interview/page.tsx
│
├── locations/
│   ├── page.tsx                # All cities hub
│   └── [city]/
│       ├── page.tsx            # e.g., /locations/kanpur
│       └── [subject]/
│           └── page.tsx        # e.g., /locations/kanpur/maths
│
├── book-demo/page.tsx          # Demo booking CTA page
├── pricing/page.tsx
├── about/page.tsx
├── tutors/
│   ├── page.tsx
│   └── [slug]/page.tsx         # Individual tutor profiles
├── blog/
│   ├── page.tsx
│   └── [slug]/page.tsx
├── resources/page.tsx
└── reviews/page.tsx

components/
├── ui/                         # shadcn components
├── layout/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   └── MobileMenu.tsx
├── home/
│   ├── HeroSection.tsx
│   ├── StatsBar.tsx
│   ├── SubjectsGrid.tsx
│   ├── HowItWorks.tsx
│   ├── TestimonialsCarousel.tsx
│   ├── TrustSignals.tsx
│   └── CTABanner.tsx
├── shared/
│   ├── BookDemoButton.tsx
│   ├── WhatsAppButton.tsx      # Sticky WhatsApp CTA
│   ├── CourseCard.tsx
│   ├── TutorCard.tsx
│   ├── CityCard.tsx
│   ├── FAQAccordion.tsx
│   ├── TestimonialCard.tsx
│   └── SchemaMarkup.tsx        # JSON-LD injector
└── forms/
    └── DemoBookingForm.tsx

lib/
├── constants/
│   ├── cities.ts               # All city data + metadata
│   ├── courses.ts              # Course data
│   ├── tutors.ts               # Tutor profiles
│   └── keywords.ts             # SEO keyword map per page
├── utils/
│   └── metadata.ts             # generateMetadata helper
└── schema/
    └── jsonld.ts               # Schema.org builders

═══════════════════════════════════════
PAGE-BY-PAGE SPECIFICATIONS
═══════════════════════════════════════

── HOMEPAGE (app/page.tsx) ──────────

Section 1: Hero
- Full viewport height
- Background: Deep black with animated gold particle 
  field (canvas or CSS, subtle — not flashy)
- Headline (Syne Bold, 64px desktop):
  "India's Most Personal Online Classroom"
- Subheadline (DM Sans, 20px, muted):
  "1-on-1 tuition for Class 5–10 + Coding + Interview Prep.
   Ask anything. Learn at your pace."
- Two CTAs side by side:
  Primary: "Book Free Demo Class" (gold filled button)
  Secondary: "Solve a Doubt Now" (gold outlined button)
- Trust micro-copy below CTAs:
  "No card required · Free first session · Cancel anytime"
- Animated number counters on scroll:
  1,000+ Students | 4.9★ Rating | 15+ Cities | 98% Would Recommend

Section 2: Stats Bar
- Full-width dark gold-bordered strip
- 4 animated counters with icons
- Framer Motion countUp on viewport entry

Section 3: What We Offer (Subjects Grid)
- Heading: "Everything your child needs. One platform."
- Grid of cards (3 cols desktop, 2 tablet, 1 mobile):
  Each card has:
  • Gold icon (Lucide)
  • Subject name
  • Classes covered
  • "Explore →" link
  Cards: Maths, Science, Physics, Chemistry, Biology,
  Python, C++, Java, MERN Stack, Interview Prep, 
  Doubt Solving

Section 4: How It Works (3 steps)
- Numbered steps with connecting gold line
- Step 1: Book a Free Demo
- Step 2: Meet Your Tutor
- Step 3: Learn, Clear Doubts, Score Better
- Framer Motion staggered reveal

Section 5: Featured Tutors
- Horizontal scroll on mobile, grid on desktop
- TutorCard component: photo, name, subject, 
  qualification, rating, "View Profile" link

Section 6: Testimonials Carousel
- Video testimonials placeholder + text fallback
- Parent + Student quotes
- Star rating display
- City tag on each testimonial

Section 7: City Coverage
- "Now serving students in 15+ cities across North India"
- Map visual or city chips in gold
- Each chip links to /locations/[city]

Section 8: Lead Magnet Banner
- Dark gold-bordered banner
- "Free Download: Class 10 Board Exam Formula Sheet"
- Email capture form (React Hook Form + Zod)
- On submit: show PDF download link + WhatsApp opt-in

Section 9: FAQ Accordion
- FAQPage schema markup
- 8–10 common parent/student questions

Section 10: Final CTA
- "Still thinking? Talk to us on WhatsApp."
- Large gold WhatsApp button
- "Book Free Demo" repeat

── CITY PAGE TEMPLATE ───────────────
app/locations/[city]/page.tsx

Dynamic route — receives city slug
Data driven from lib/constants/cities.ts

cities.ts structure:
{
  slug: "kanpur",
  name: "Kanpur",
  state: "Uttar Pradesh",
  boards: ["CBSE", "UP Board", "ICSE"],
  metaTitle: "Online Tuition in Kanpur — 1-on-1 Classes | ClearKaro",
  metaDescription: "...",
  h1: "Online 1-on-1 Tuition in Kanpur",
  intro: "City-specific intro paragraph mentioning Kanpur, UP Board...",
  testimonials: [...city-specific quotes],
  faqs: [...city-specific FAQs],
  nearbyAreas: ["Govind Nagar", "Kidwai Nagar", "Kakadeo"],
  coordinates: { lat: 26.4499, lng: 80.3319 }
}

Page sections:
1. Hero with city name in H1 (SEO critical)
2. Why Kanpur students choose us
3. Subjects available (same grid, city-contextualised)
4. Local tutors available (filtered)
5. City-specific testimonials
6. Pricing section
7. City FAQ accordion (CBSE vs UP Board context)
8. CTA: "Book Free Demo from Kanpur"

── COURSE PAGE TEMPLATE ─────────────
(Same structure for all coding + subject pages)

Sections:
1. Hero: Course name, who it's for, outcome promise
2. Curriculum breakdown (accordion)
3. Meet your tutor (specific to subject)
4. Student outcomes / results
5. Pricing (3 tiers)
6. FAQ
7. Related courses
8. Book Demo CTA

Include Course JSON-LD schema:
{
  "@type": "Course",
  "name": "Python Programming for Beginners",
  "description": "...",
  "provider": { "@type": "Organization", "name": "ClearKaro" },
  "hasCourseInstance": { ... }
}

═══════════════════════════════════════
NAVBAR
═══════════════════════════════════════
Desktop:
Logo (left) | Nav links (center) | CTAs (right)

Nav links with dropdowns:
- Tuition ▾ (Maths, Science, Physics, Chemistry, Biology, 
              Class 5, 6, 7, 8, 9, 10, Doubt Solving)
- Coding ▾  (Python, Java, C++, MERN Stack, For Students)
- Interview Prep
- Cities ▾  (Delhi, Lucknow, Kanpur, Noida, + more)
- Pricing
- Blog

Right CTAs:
[WhatsApp Us] [Book Free Demo →] (gold filled)

Mobile:
Hamburger → Full-screen slide-in menu, same structure
WhatsApp sticky button always visible (bottom right)

Behavior:
- Transparent on hero, solid #111 on scroll
- Gold bottom border on scroll
- Backdrop blur on scroll

═══════════════════════════════════════
FOOTER
═══════════════════════════════════════
4-column layout:
Col 1: Logo + tagline + social links
Col 2: Tuition links (all class + subject pages)
Col 3: Coding + Interview links
Col 4: Cities served

Bottom bar: 
"© 2025 ClearKaro | India's Most Personal Online Classroom"
Trust badges: Google Rating | SSL Secure | 1,000+ Students

═══════════════════════════════════════
COMPONENTS SPECS
═══════════════════════════════════════

WhatsAppButton.tsx (Sticky):
- Fixed position, bottom-right
- WhatsApp green #25D366 with gold ring
- "Chat with us" tooltip on hover
- Links to: https://wa.me/91XXXXXXXXXX
- Visible on all pages

BookDemoButton.tsx:
- Variant: "primary" (gold filled) | "outline" (gold border)
- onClick: navigate to /book-demo OR open modal
- Loading state with spinner
- Include micro-copy: "Free · No card required"

DemoBookingForm.tsx:
Fields: Name, Phone (Indian +91), Class/Course, City, 
        Preferred time slot
Validation: Zod schema
On submit: 
  1. POST to /api/book-demo
  2. Send WhatsApp message to admin via WhatsApp API
  3. Show success state with confirmation

FAQAccordion.tsx:
- Inject FAQPage JSON-LD automatically
- Smooth Framer Motion expand/collapse
- Gold chevron icon

TestimonialsCarousel.tsx:
- Auto-play with 4s interval
- Pause on hover
- Dots navigation
- Star ratings (gold)
- City tag badge

═══════════════════════════════════════
SEO IMPLEMENTATION (CRITICAL)
═══════════════════════════════════════

lib/utils/metadata.ts:
Create a generatePageMetadata() helper that builds:
- title with brand suffix
- description
- openGraph with image, locale: "en_IN"
- twitter card
- canonical URL
- robots: index, follow

Every page.tsx must export generateMetadata().

Example for city page:
export async function generateMetadata({ params }) {
  const city = getCityData(params.city)
  return generatePageMetadata({
    title: `Online Tuition in ${city.name} — 1-on-1 Classes`,
    description: `Best online tutor in ${city.name} for Class 5-10. 
                  Maths, Science, Coding. Free demo class. Book now.`,
    path: `/locations/${params.city}`,
  })
}

app/sitemap.ts:
Auto-generate sitemap entries for:
- All static pages
- All city pages (from cities array)
- All class pages (class-5 to class-10)
- All course pages
- All blog posts
- All city × subject combos

Schema components to build:
<EducationalOrganizationSchema />  → home
<CourseSchema course={data} />     → course pages
<LocalBusinessSchema city={data} /> → city pages
<FAQSchema faqs={data} />          → any page with FAQs
<ReviewSchema reviews={data} />    → testimonials sections

═══════════════════════════════════════
ANIMATIONS (Framer Motion)
═══════════════════════════════════════
- Hero headline: staggered word reveal on load
- Stats counters: countUp animation on viewport entry
- Cards: fade up + scale on scroll (staggered)
- Navbar: smooth background transition on scroll
- Page transitions: fade between routes
- Gold particle canvas in hero: subtle, performant
  (use requestAnimationFrame, max 60 particles)
- CTA buttons: subtle gold glow pulse on idle

Keep animations PERFORMANT:
- Use will-change sparingly
- Prefer transform/opacity only
- Disable animations if prefers-reduced-motion

═══════════════════════════════════════
TAILWIND CONFIG (tailwind.config.ts)
═══════════════════════════════════════
Extend with:
colors: {
  gold: {
    DEFAULT: '#D4AF37',
    light: '#F5D06B',
    muted: '#8B6914',
    pale: 'rgba(212,175,55,0.1)',
  },
  ink: {
    DEFAULT: '#0a0a0a',
    card: '#111111',
    surface: '#1a1a1a',
  }
}
fontFamily: {
  display: ['Syne', 'sans-serif'],
  body: ['DM Sans', 'sans-serif'],
  mono: ['DM Mono', 'monospace'],
}

═══════════════════════════════════════
RESPONSIVE BREAKPOINTS
═══════════════════════════════════════
Mobile-first. Breakpoints:
- sm: 640px
- md: 768px  
- lg: 1024px
- xl: 1280px

Mobile priorities:
- WhatsApp CTA always visible
- Nav collapses to hamburger
- Hero CTA stacks vertically
- Cards go to single column
- Font sizes scale down (clamp())
- Touch-friendly tap targets (min 44px)

═══════════════════════════════════════
API ROUTES (app/api/)
═══════════════════════════════════════
app/api/book-demo/route.ts
- Receives: name, phone, class, city, subject, timeSlot
- Validates with Zod
- Stores to: console.log / placeholder DB
- Sends WhatsApp notification to admin
- Returns: { success: true, message: "..." }

app/api/download-lead/route.ts
- Receives: email, name, resource type
- Returns: { downloadUrl: "..." }
- Stores email for nurture sequence

═══════════════════════════════════════
PERFORMANCE REQUIREMENTS
═══════════════════════════════════════
- Lighthouse score target: 90+ all categories
- Images: next/image with WebP, lazy loading
- Fonts: next/font (no layout shift)
- No unused CSS (Tailwind purge)
- Static generation for all city + course pages
  (generateStaticParams for dynamic routes)
- ISR for blog posts (revalidate: 3600)
- Bundle size: keep JS under 150kb first load

═══════════════════════════════════════
PLACEHOLDER DATA TO CREATE
═══════════════════════════════════════
Create realistic placeholder data in /lib/constants/:

cities.ts: 
  15 cities — Delhi, Lucknow, Kanpur, Noida, Agra, 
  Gurgaon, Allahabad, Jaipur, Chandigarh, Meerut,
  Varanasi, Patna, Ludhiana, Dehradun, Faridabad

courses.ts: 
  All coding courses + school subjects with:
  curriculum, outcomes, duration, price, tutor

tutors.ts: 
  6–8 tutor profiles with subject expertise, 
  qualification, rating, student count, bio

testimonials.ts:
  20 testimonials — mix of students and parents,
  across multiple cities and subjects

faqs.ts:
  Global FAQs + per-page FAQ overrides

blogPosts.ts:
  5 placeholder posts with SEO metadata

═══════════════════════════════════════
FINAL DELIVERABLE CHECKLIST
═══════════════════════════════════════
□ All pages render without errors
□ generateMetadata on every page.tsx
□ All JSON-LD schemas injected correctly
□ sitemap.xml accessible at /sitemap.xml
□ robots.txt accessible at /robots.txt
□ WhatsApp sticky button on all pages
□ Demo booking form functional
□ Mobile responsive (test all breakpoints)
□ Dark theme consistent everywhere
□ Gold accent used correctly (not overused)
□ All internal links working
□ next/image on every image
□ Framer Motion animations smooth
□ No console errors
□ TypeScript strict mode, no 'any' types