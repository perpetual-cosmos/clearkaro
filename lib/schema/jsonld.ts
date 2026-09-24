import { SITE_URL } from "@/lib/constants/site";
import { testimonials } from "@/lib/constants/testimonials";

const reviewListSchema = testimonials.map((t) => ({
  "@type": "Review",
  "author": {
    "@type": "Person",
    "name": t.name
  },
  "reviewRating": {
    "@type": "Rating",
    "ratingValue": t.rating,
    "bestRating": "5",
    "worstRating": "1"
  },
  "reviewBody": t.content
}));

export const generateOrganizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "name": "ClearKaro",
  "url": SITE_URL,
  "logo": {
    "@type": "ImageObject",
    "url": `${SITE_URL}/icon.png`,
    "width": 512,
    "height": 512
  },
  "description": "ClearKaro is an online tutoring platform founded by Tarun Singh offering 1-on-1 personalized coding and academic tuition for school and college students across India. Subjects include Mathematics, Science, Physics, Chemistry, Biology, Python, Java, C++, and MERN Stack.",
  "telephone": "+91-9451172458",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": testimonials.length.toString(),
    "bestRating": "5",
    "worstRating": "1"
  },
  "review": reviewListSchema,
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
  "description": "Tarun Singh is a B.Tech graduate and founder of ClearKaro, an online tutoring platform based in Kanpur, Uttar Pradesh. He specializes in programming education, coding mentorship, and personalized academic tuition for school and college students across India.",
  "url": `${SITE_URL}/about`,
  "image": `${SITE_URL}/icon.png`,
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
    "Online Tutoring"
  ],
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
  }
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
    "item": crumb.url.startsWith("http") ? crumb.url : `${SITE_URL}${crumb.url}`
  }))
});

export const generateCourseSchema = (course: {
  name: string;
  description: string;
  url?: string;
  provider?: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "Course",
  "name": course.name,
  "description": course.description,
  "url": course.url ? (course.url.startsWith("http") ? course.url : `${SITE_URL}${course.url}`) : SITE_URL,
  "provider": {
    "@type": "EducationalOrganization",
    "name": "ClearKaro",
    "url": SITE_URL
  },
  "offers": [
    {
      "@type": "Offer",
      "category": "Free Demo Class",
      "price": "0",
      "priceCurrency": "INR",
      "availability": "https://schema.org/InStock",
      "url": `${SITE_URL}/book-demo`
    }
  ],
  "hasCourseInstance": {
    "@type": "CourseInstance",
    "courseMode": "Online 1-on-1 Interactive Live Classes",
    "instructor": {
      "@type": "Person",
      "name": "Tarun Singh & ClearKaro Tutors"
    }
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": testimonials.length.toString(),
    "bestRating": "5",
    "worstRating": "1"
  }
});

export const generateLocalBusinessSchema = (city: { name: string; slug: string; state: string }) => ({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/locations/${city.slug}#localbusiness`,
  "name": `ClearKaro 1-on-1 Online Tuition ${city.name}`,
  "description": `Best online 1-on-1 academic tuition and coding classes in ${city.name} for CBSE, ICSE, UP Board and College students.`,
  "url": `${SITE_URL}/locations/${city.slug}`,
  "telephone": "+91-9451172458",
  "priceRange": "₹₹",
  "image": `${SITE_URL}/icon.png`,
  "address": {
    "@type": "PostalAddress",
    "addressLocality": city.name,
    "addressRegion": city.state,
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "addressCountry": "IN"
  },
  "areaServed": {
    "@type": "City",
    "name": city.name
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": testimonials.length.toString(),
    "bestRating": "5",
    "worstRating": "1"
  },
  "review": reviewListSchema
});

export const generateFAQSchema = (faqs: { question: string; answer: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqs.map((faq) => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }))
});

export const generateBlogPostingSchema = (post: {
  title: string;
  description: string;
  slug: string;
  publishedAt: string;
  updatedAt?: string;
  authorName?: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": post.title,
  "description": post.description,
  "url": `${SITE_URL}/blog/${post.slug}`,
  "datePublished": post.publishedAt,
  "dateModified": post.updatedAt || post.publishedAt,
  "author": {
    "@type": "Person",
    "name": post.authorName || "Tarun Singh",
    "url": `${SITE_URL}/about`
  },
  "publisher": {
    "@type": "EducationalOrganization",
    "name": "ClearKaro",
    "logo": {
      "@type": "ImageObject",
      "url": `${SITE_URL}/icon.png`
    }
  },
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": `${SITE_URL}/blog/${post.slug}`
  }
});



