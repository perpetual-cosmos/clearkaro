import Image from "next/image";
import { Star } from "lucide-react";

interface TutorCardProps {
  photo?: string;
  name: string;
  subject: string;
  qualification: string;
  rating?: number;
  sessionCount?: string;
  quote: string;
}

export default function TutorCard({
  photo,
  name,
  subject,
  qualification,
  rating = 5.0,
  sessionCount = "500+",
  quote
}: TutorCardProps) {
  return (
    <div className="bg-ink-card border border-brand-border rounded-2xl p-8 shadow-xl flex flex-col h-full hover:border-gold/30 transition-colors">
      <div className="flex items-start gap-4 mb-6">
        <div className="w-16 h-16 rounded-full bg-gold/10 overflow-hidden relative shrink-0 border border-gold/20 flex items-center justify-center">
          {photo ? (
            <Image src={photo} alt={name} fill className="object-cover" />
          ) : (
            <span className="text-xl font-bold text-gold">{name.charAt(0)}</span>
          )}
        </div>
        
        <div>
          <h4 className="text-xl font-bold text-primary">{name}</h4>
          <p className="text-sm font-medium text-gold mb-1">{subject}</p>
          <p className="text-xs text-muted-text">{qualification}</p>
        </div>
      </div>
      
      <div className="flex items-center gap-4 text-xs font-mono mb-6 pb-6 border-b border-brand-border">
        <div className="flex items-center gap-1.5 text-primary">
          <Star className="w-4 h-4 text-gold fill-gold" />
          <span>{rating.toFixed(1)} Rating</span>
        </div>
        <div className="text-muted-text">
          <span>{sessionCount} Sessions</span>
        </div>
      </div>
      
      <blockquote className="mt-auto">
        <p className="text-muted-text italic leading-relaxed text-sm">
          "{quote}"
        </p>
      </blockquote>
    </div>
  );
}
