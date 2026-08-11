import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface PricingCardProps {
  planName: string;
  price: string;
  originalPrice?: string;
  savings?: string;
  subtext: string;
  includes: string[];
  isCombo?: boolean;
  isPerSession?: boolean;
  ctaText?: string;
  href?: string;
}

export default function PricingCard({
  planName,
  price,
  originalPrice,
  savings,
  subtext,
  includes,
  isCombo = false,
  isPerSession = false,
  ctaText = "Book Free Demo",
  href = "/book-demo"
}: PricingCardProps) {
  return (
    <div className={cn(
      "relative rounded-2xl p-8 flex flex-col h-full",
      isCombo 
        ? "bg-ink border-2 border-gold shadow-[0_0_30px_rgba(212,175,55,0.15)]" 
        : "bg-ink-card border border-brand-border"
    )}>
      {isCombo && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <span className="bg-gold text-ink text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
            Most Popular
          </span>
        </div>
      )}

      <div className="mb-6">
        <h3 className="text-xl font-bold text-primary mb-2">{planName}</h3>
        {isPerSession && (
          <span className="text-gold text-sm font-semibold tracking-wider uppercase mb-2 block">
            Per Session
          </span>
        )}
        
        <div className="flex items-baseline gap-2 mb-2">
          {originalPrice && (
            <span className="text-muted-text line-through text-lg">{originalPrice}</span>
          )}
          <span className="text-4xl font-display font-bold text-primary">{price}</span>
        </div>
        
        {savings && (
          <p className="text-[#25D366] text-sm font-medium mb-2">{savings}</p>
        )}
        <p className="text-sm text-muted-text">{subtext}</p>
      </div>

      <div className="flex-1">
        <ul className="space-y-3 mb-8">
          {includes.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <Check className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <span className="text-sm text-primary/90">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <Link href={href} className="mt-auto block w-full">
        <Button 
          className={cn(
            "w-full h-12 text-base font-bold",
            isCombo 
              ? "bg-gold hover:bg-gold-light text-ink" 
              : "border-gold text-gold hover:bg-gold/10"
          )}
          variant={isCombo ? "default" : "outline"}
        >
          {ctaText}
        </Button>
      </Link>
    </div>
  );
}
