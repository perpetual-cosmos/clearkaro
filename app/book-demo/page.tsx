import DemoBookingForm from "@/components/forms/DemoBookingForm";
import { generatePageMetadata } from "@/lib/utils/metadata";
import { CheckCircle2 } from "lucide-react";

export const metadata = generatePageMetadata({
  title: "Book a Free Demo Class",
  description: "Book a free 1-on-1 demo class with our expert tutors. Experience the difference of personalized learning.",
  path: "/book-demo",
});

export default function BookDemoPage() {
  return (
    <main className="min-h-screen bg-ink pt-20 pb-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(212,175,55,0.05),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_100%,rgba(212,175,55,0.05),transparent_50%)]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center max-w-6xl mx-auto">
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-black leading-tight mb-6">
              Your <br />
              <span className="text-gradient-gold">Success Story</span> <br />
              Starts Here.
            </h1>
            <p className="text-xl text-muted-text mb-10 leading-relaxed max-w-lg">
              Experience India's most personal online classroom. See why 1,000+ students and parents trust us.
            </p>

            <div className="space-y-6 mb-10">
              {[
                "100% Free First Session",
                "No Credit Card Required",
                "Matched with Top Local Tutors",
                "Instant Doubt Solving"
              ].map((benefit, i) => (
                <div key={i} className="flex items-center gap-4 text-primary">
                  <CheckCircle2 className="text-gold shrink-0" size={24} />
                  <span className="font-medium text-lg">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <DemoBookingForm />

            {/* Decorative elements behind form */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-gold/10 rounded-full blur-2xl -z-10" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gold/10 rounded-full blur-2xl -z-10" />
          </div>
        </div>
      </div>
    </main>
  );
}
