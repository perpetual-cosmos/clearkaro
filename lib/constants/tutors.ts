export interface Tutor {
  slug: string;
  name: string;
  photo: string;
  subjects: string[];
  qualification: string;
  experience: string;
  rating: number;
  studentCount: number;
  bio: string;
}

export const tutors: Tutor[] = [
  {
    slug: "amit-sharma",
    name: "Amit Sharma",
    photo: "/tutors/amit.jpg",
    subjects: ["Mathematics", "Physics"],
    qualification: "M.Sc. Mathematics, B.Ed.",
    experience: "8+ Years",
    rating: 4.9,
    studentCount: 450,
    bio: "Passionate about making maths easy and fun for students. Expert in CBSE and UP Board curricula."
  },
  {
    slug: "priya-verma",
    name: "Priya Verma",
    photo: "/tutors/priya.jpg",
    subjects: ["Science", "Biology"],
    qualification: "Ph.D. in Biological Sciences",
    experience: "6+ Years",
    rating: 4.8,
    studentCount: 320,
    bio: "Focused on conceptual understanding and visual learning in Science. Dedicated to helping students excel."
  },
  {
    slug: "rahul-gupta",
    name: "Rahul Gupta",
    photo: "/tutors/rahul.jpg",
    subjects: ["Python", "MERN Stack"],
    qualification: "B.Tech Computer Science (Senior Software Engineer & Mentor)",
    experience: "5+ Years",
    rating: 5.0,
    studentCount: 200,
    bio: "Senior Full Stack Developer turned educator. Helping students build real-world applications."
  }
];

export const getTutorData = (slug: string) => tutors.find(t => t.slug === slug);
