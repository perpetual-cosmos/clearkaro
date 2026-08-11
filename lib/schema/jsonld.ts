export const generateOrganizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "name": "ClearKaro",
  "url": "https://clearkaro.in",
  "logo": "https://clearkaro.in/logo.png",
  "description": "India's Most Personal Online Classroom providing 1-on-1 tuition and coding classes.",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Kanpur",
    "addressRegion": "UP",
    "addressCountry": "IN"
  },
  "sameAs": [
    "https://facebook.com/clearkaro",
    "https://instagram.com/clearkaro",
    "https://linkedin.com/company/clearkaro"
  ]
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
