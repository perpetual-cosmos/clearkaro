export interface City {
  slug: string;
  name: string;
  state: string;
  boards: string[];
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  testimonials?: {
    name: string;
    role: string;
    content: string;
    rating: number;
  }[];
  faqs?: {
    question: string;
    answer: string;
  }[];
  nearbyAreas: string[];
  coordinates: { lat: number; lng: number };
}

export const cities: City[] = [
  {
    slug: "kanpur",
    name: "Kanpur",
    state: "Uttar Pradesh",
    boards: ["CBSE", "UP Board", "ICSE"],
    metaTitle: "Online Tuition in Kanpur — 1-on-1 Classes | ClearKaro",
    metaDescription: "Best online tutor in Kanpur for Class 5-10. Maths, Science, Coding. Personal attention, free demo class. Book now.",
    h1: "Online 1-on-1 Tuition in Kanpur",
    intro: "Empowering Kanpur's students with personalized learning. Whether it's mastering UP Board Science or CBSE Maths, our expert tutors provide the individual attention your child needs to excel from the comfort of your home in Kanpur.",
    nearbyAreas: ["Govind Nagar", "Kidwai Nagar", "Kakadeo", "Civil Lines", "Swaroop Nagar"],
    coordinates: { lat: 26.4499, lng: 80.3319 },
    faqs: [
      {
        question: "Do you provide tutors for UP Board in Kanpur?",
        answer: "Yes, we have specialized tutors who are experts in the UP Board curriculum for both Science and Maths."
      }
    ]
  },
  {
    slug: "lucknow",
    name: "Lucknow",
    state: "Uttar Pradesh",
    boards: ["CBSE", "ICSE", "UP Board"],
    metaTitle: "Best Online Maths & Science Tutor in Lucknow | ClearKaro",
    metaDescription: "Get the best 1-on-1 online tuition in Lucknow. Expert teachers for Class 5-10. Free demo class available.",
    h1: "Personalized Online Tuition in Lucknow",
    intro: "Lucknow's brightest minds deserve the best guidance. Our platform connects students in Lucknow with top-tier tutors for school subjects and coding.",
    nearbyAreas: ["Gomti Nagar", "Aliganj", "Hazratganj", "Indira Nagar", "Jankipuram"],
    coordinates: { lat: 26.8467, lng: 80.9462 }
  },
  {
    slug: "delhi",
    name: "Delhi",
    state: "Delhi",
    boards: ["CBSE", "ICSE"],
    metaTitle: "Online Tuition in Delhi — CBSE Class 10 & Coding | ClearKaro",
    metaDescription: "Top-rated online tutors in Delhi for Class 5-10. Specialized CBSE coaching and coding classes. Book a free demo today.",
    h1: "Premium Online 1-on-1 Tuition in Delhi",
    intro: "Leading the digital education revolution in Delhi. We provide high-quality, personalized online classes tailored to the competitive CBSE landscape of Delhi.",
    nearbyAreas: ["Rohini", "Dwarka", "South Delhi", "Janakpuri", "Pitampura"],
    coordinates: { lat: 28.6139, lng: 77.2090 }
  },
  {
    slug: "noida",
    name: "Noida",
    state: "Uttar Pradesh",
    boards: ["CBSE", "ICSE"],
    metaTitle: "Coding Classes & Online Tuition in Noida | ClearKaro",
    metaDescription: "1-on-1 coding and school tuition in Noida. Python, Java, Maths, Science. Expert mentors for your child's success.",
    h1: "Online Tuition & Coding Classes in Noida",
    intro: "In the heart of India's tech hub, we prepare Noida's students for the future with world-class coding and academic tutoring.",
    nearbyAreas: ["Sector 15", "Sector 62", "Greater Noida", "Sector 18", "Sector 128"],
    coordinates: { lat: 28.5355, lng: 77.3910 }
  }
  // ... Add more cities as per spec
];

export const getCityData = (slug: string) => cities.find(c => c.slug === slug);
