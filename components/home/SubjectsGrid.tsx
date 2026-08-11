import CourseCard from "../shared/CourseCard";
import { Sparkles } from "lucide-react";

const SUBJECTS = [
  { name: "Mathematics", slug: "maths", classes: ["5-10"], iconName: "Calculator", category: "tuition" },
  { name: "Science", slug: "science", classes: ["5-10"], iconName: "Beaker", category: "tuition" },
  { name: "Physics", slug: "physics", classes: ["9-10"], iconName: "Zap", category: "tuition" },
  { name: "Chemistry", slug: "chemistry", classes: ["9-10"], iconName: "FlaskConical", category: "tuition" },
  { name: "Biology", slug: "biology", classes: ["9-10"], iconName: "Dna", category: "tuition" },
  { name: "Python", slug: "python", iconName: "Code2", category: "coding" },
  { name: "MERN Stack", slug: "mern-stack", iconName: "Layers", category: "coding" },
  { name: "Doubt Solving", slug: "doubt-solving", iconName: "MessageCircleQuestion", category: "tuition" },
];

export default function SubjectsGrid() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-gold/5 blur-[160px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs font-mono tracking-widest uppercase mb-4">
            <Sparkles size={14} />
            <span>Comprehensive Learning Programs</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
            Everything your child needs. <br className="hidden md:block" />
            <span className="text-gradient-gold">One complete platform.</span>
          </h2>
          <p className="text-muted-text text-lg leading-relaxed">
            From scoring top marks in school exams to building software projects & career skills, 
            we cover the entire student learning lifecycle.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SUBJECTS.map((subject) => (
            <CourseCard
              key={subject.slug}
              name={subject.name}
              slug={subject.slug}
              classes={subject.classes}
              iconName={subject.iconName}
              category={subject.category as any}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
