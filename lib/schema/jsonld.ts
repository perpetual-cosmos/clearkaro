export const generateOrganizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "name": "ClearKaro",
  "url": "https://clearkaro.in",
  "logo": {
    "@type": "ImageObject",
    "url": "https://clearkaro.in/logo.png",
    "width": 512,
    "height": 512
  },
  "description": "ClearKaro is an online tutoring platform founded by Tarun Singh (B.Tech graduate) offering 1-on-1 personalized coding and academic tuition for school and college students across India. Subjects include Mathematics, Science, Physics, Chemistry, Biology, Python, Java, C++, and MERN Stack.",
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
    "serviceUrl": "https://clearkaro.in"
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
  "url": "https://clearkaro.in/about",
  "image": "https://clearkaro.in/tarunsinghmod.png",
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
    "url": "https://clearkaro.in"
  },
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Kanpur",
    "addressRegion": "Uttar Pradesh",
    "addressCountry": "IN"
  },
  "sameAs": [
    "https://clearkaro.in",
    "https://clearkaro.in/about"
  ]
});

export const generateWebSiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "ClearKaro",
  "url": "https://clearkaro.in",
  "inLanguage": ["en-IN", "hi"],
  "publisher": {
    "@type": "EducationalOrganization",
    "name": "ClearKaro"
  },
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://clearkaro.in/search?q={search_term_string}"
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
    "url": "https://clearkaro.in"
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
    "sameAs": "https://clearkaro.in"
  }
});

export const generateLocalBusinessSchema = (city: any) => ({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": `ClearKaro Online Tuition ${city.name}`,
  "description": `Best online 1-on-1 tuition in ${city.name} for school and coding.`,
  "url": `https://clearkaro.in/locations/${city.slug}`,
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

