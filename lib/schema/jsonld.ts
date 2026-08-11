import { SITE_URL } from "@/lib/constants/site";

export const generateOrganizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "name": "ClearKaro",
  "url": SITE_URL,
  "logo": {
    "@type": "ImageObject",
    "url": `${SITE_URL}/logo.png`,
    "width": 512,
    "height": 512
  },
  "description": "ClearKaro is an online tutoring platform founded by Tarun Singh (B.Tech graduate) offering 1-on-1 personalized coding and academic tuition for school and college students across India. Subjects include Mathematics, Science, Physics, Chemistry, Biology, Python, Java, C++, and MERN Stack.",
  "telephone": "+91-9451172458",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+91-9451172458",
    "contactType": "customer service",
    "areaServed": "IN",
    "availableLanguage": ["English", "Hindi"]
  },
  "foundingLocation": {
    "@type": "Place",
    "name": "Kanpur, Uttar Pradesh, India"
  },
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Kanpur",
    "addressRegion": "Uttar Pradesh",
    "addressCountry": "IN"
  },
  "areaServed": {
    "@type": "Country",
    "name": "India"
  },
  "availableChannel": {
    "@type": "ServiceChannel",
    "serviceType": "Online",
    "serviceUrl": SITE_URL
  },
  "knowsAbout": [
    "Mathematics Tuition",
    "Physics Tuition",
    "Science Tuition",
    "Chemistry Tuition",
    "Biology Tuition",
    "Python Programming",
    "Java Programming",
    "C++ Programming",
    "MERN Stack Web Development",
    "CBSE Curriculum",
    "UP Board Curriculum",
    "Coding for School Students",
    "Placement Preparation",
    "Technical Interview Coaching"
  ],
  "sameAs": [
    "https://facebook.com/clearkaro",
    "https://instagram.com/clearkaro",
    "https://linkedin.com/company/clearkaro"
  ]
});

export const generateFounderPersonSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Tarun Singh",
  "jobTitle": "Founder & Coding Tutor",
  "description": "Tarun Singh is a B.Tech graduate and the founder of ClearKaro, an online tutoring platform based in Kanpur, Uttar Pradesh. He specializes in programming education, coding mentorship, and personalized academic tuition for school and college students across India.",
  "url": `${SITE_URL}/about`,
  "image": `${SITE_URL}/tarunsinghmod.png`,
  "alumniOf": {
    "@type": "EducationalOrganization",
    "name": "B.Tech Engineering College"
  },
  "knowsAbout": [
    "Programming",
    "Coding",
    "Python",
    "Java",
    "C++",
    "MERN Stack",
    "Mathematics",
    "Physics",
    "Computer Science",
    "Online Tutoring",
    "Placement Preparation",
    "Coding Interview Preparation"
  ],
  "hasOccupation": {
    "@type": "Occupation",
    "name": "Online Tutor and Coding Mentor",
    "occupationalCategory": "Education",
    "skills": "Programming, Mathematics, Physics, Online Teaching"
  },
  "worksFor": {
    "@type": "EducationalOrganization",
    "name": "ClearKaro",
    "url": SITE_URL
  },
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Kanpur",
    "addressRegion": "Uttar Pradesh",
    "addressCountry": "IN"
  },
  "sameAs": [
    SITE_URL,
    `${SITE_URL}/about`
  ]
});

export const generateWebSiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "ClearKaro",
  "url": SITE_URL,
  "inLanguage": ["en-IN", "hi"],
  "publisher": {
    "@type": "EducationalOrganization",
    "name": "ClearKaro"
  },
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": `${SITE_URL}/search?q={search_term_string}`
    },
    "query-input": "required name=search_term_string"
  }
});

export const generateServiceSchema = (service: {
  name: string;
  description: string;
  url: string;
  audience: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "name": service.name,
  "description": service.description,
  "url": service.url,
  "provider": {
    "@type": "EducationalOrganization",
    "name": "ClearKaro",
    "url": SITE_URL
  },
  "areaServed": {
    "@type": "Country",
    "name": "India"
  },
  "availableChannel": {
    "@type": "ServiceChannel",
    "serviceType": "Online"
  },
  "audience": {
    "@type": "Audience",
    "audienceType": service.audience
  },
  "serviceType": "Online Tutoring"
});

export const generateBreadcrumbSchema = (
  breadcrumbs: { name: string; url: string }[]
) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": breadcrumbs.map((crumb, idx) => ({
    "@type": "ListItem",
    "position": idx + 1,
    "name": crumb.name,
    "item": crumb.url
  }))
});

export const generateCourseSchema = (course: any) => ({
  "@context": "https://schema.org",
  "@type": "Course",
  "name": course.name,
  "description": course.description,
  "provider": {
    "@type": "Organization",
    "name": "ClearKaro",
    "sameAs": SITE_URL
  }
});

export const generateLocalBusinessSchema = (city: any) => ({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": `ClearKaro Online Tuition ${city.name}`,
  "description": `Best online 1-on-1 tuition in ${city.name} for school and coding.`,
  "url": `${SITE_URL}/locations/${city.slug}`,
  "address": {
    "@type": "PostalAddress",
    "addressLocality": city.name,
    "addressRegion": city.state,
    "addressCountry": "IN"
  }
});

export const generateFAQSchema = (faqs: { question: string; answer: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqs.map(faq => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }))
});


