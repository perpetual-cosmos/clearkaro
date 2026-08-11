export interface Course {
  id: string;
  slug: string;
  name: string;
  category: 'tuition' | 'coding' | 'interview';
  description: string;
  targetAudience: string;
  classes?: string[];
  features: string[];
  curriculum: {
    title: string;
    topics: string[];
  }[];
  outcomes: string[];
  duration: string;
  price?: {
    basic: string;
    standard: string;
    premium: string;
  };
}

export const courses: Course[] = [
  {
    id: "maths-tuition",
    slug: "maths",
    name: "Mathematics",
    category: "tuition",
    description: "Master mathematical concepts with personalized 1-on-1 sessions. From basic arithmetic to advanced algebra and geometry.",
    targetAudience: "Class 5 to 10 Students",
    classes: ["5", "6", "7", "8", "9", "10"],
    features: ["Customized pace", "Doubt solving", "Exam preparation", "NCERT & Board focus"],
    curriculum: [
      { title: "Foundations", topics: ["Number Systems", "Basic Arithmetic", "Fractions & Decimals"] },
      { title: "Algebra", topics: ["Linear Equations", "Polynomials", "Quadratic Equations"] },
      { title: "Geometry", topics: ["Lines and Angles", "Triangles", "Circles", "Surface Areas"] }
    ],
    outcomes: ["Conceptual clarity", "Faster problem-solving", "Higher exam scores"],
    duration: "Ongoing"
  },
  {
    id: "science-tuition",
    slug: "science",
    name: "Science",
    category: "tuition",
    description: "In-depth understanding of Physics, Chemistry, and Biology. Interactive learning to spark curiosity.",
    targetAudience: "Class 5 to 10 Students",
    classes: ["5", "6", "7", "8", "9", "10"],
    features: ["Visual explanations", "Experiment discussions", "Detailed notes", "Regular tests"],
    curriculum: [
      { title: "Physics", topics: ["Light", "Electricity", "Motion", "Force"] },
      { title: "Chemistry", topics: ["Matter", "Atoms & Molecules", "Chemical Reactions"] },
      { title: "Biology", topics: ["Life Processes", "Cells", "Reproduction"] }
    ],
    outcomes: ["Strong scientific foundation", "Practical knowledge", "Top grades"],
    duration: "Ongoing"
  },
  {
    id: "python-coding",
    slug: "python",
    name: "Python Programming",
    category: "coding",
    description: "Learn the world's most popular programming language from scratch. Perfect for school and college students.",
    targetAudience: "School (Class 5–12) & College Students",
    features: ["Project-based learning", "1-on-1 mentorship", "Logic building", "Certificate of completion"],
    curriculum: [
      { title: "Basics", topics: ["Variables", "Data Types", "Operators"] },
      { title: "Control Flow", topics: ["If-Else", "Loops", "Functions"] },
      { title: "Projects", topics: ["Calculator", "Snake Game", "Data Analysis"] }
    ],
    outcomes: ["Coding proficiency", "Problem-solving skills", "Build your own apps"],
    duration: "3 Months"
  },
  {
    id: "mern-stack",
    slug: "mern-stack",
    name: "MERN Stack Development",
    category: "coding",
    description: "Become a Full Stack Web Developer. Learn MongoDB, Express.js, React, and Node.js.",
    targetAudience: "School (Class 9-12) & College Students",
    features: ["Industry-standard tech", "Real-world projects", "Portfolio building", "Interview prep"],
    curriculum: [
      { title: "Frontend", topics: ["React Hooks", "State Management", "Tailwind CSS"] },
      { title: "Backend", topics: ["Node.js Basics", "Express APIs", "MongoDB"] },
      { title: "Deployment", topics: ["Vercel", "Heroku", "CI/CD"] }
    ],
    outcomes: ["Full stack expertise", "Professional portfolio", "Job readiness"],
    duration: "6 Months"
  }
];

export const getCourseData = (slug: string) => courses.find(c => c.slug === slug);
