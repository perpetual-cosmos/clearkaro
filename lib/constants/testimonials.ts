export interface Testimonial {
  id: string;
  name: string;
  role: 'Student' | 'Parent';
  city: string;
  content: string;
  rating: number;
  subject?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Sanya Kapoor",
    role: "Student",
    city: "Kanpur",
    content: "The 1-on-1 sessions helped me clear my physics doubts instantly. I scored 95% in my boards thanks to ClearKaro!",
    rating: 5,
    subject: "Physics"
  },
  {
    id: "t2",
    name: "Mr. Khanna",
    role: "Parent",
    city: "Delhi",
    content: "Finding a reliable coding tutor for my son was hard until we found ClearKaro. He now loves building Python games.",
    rating: 5,
    subject: "Python"
  },
  {
    id: "t3",
    name: "Aryan Singh",
    role: "Student",
    city: "Lucknow",
    content: "The teachers here are very patient. I was weak in Maths, but now it's my favorite subject.",
    rating: 4,
    subject: "Mathematics"
  },
  {
    id: "t4",
    name: "Mrs. Gupta",
    role: "Parent",
    city: "Noida",
    content: "The flexibility of scheduling and the quality of teachers is unmatched. Highly recommend for Class 10 prep.",
    rating: 5,
    subject: "Mathematics"
  }
];
