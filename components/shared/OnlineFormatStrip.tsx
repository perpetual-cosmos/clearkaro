import { MonitorPlay, Clock, Laptop } from "lucide-react";

export default function OnlineFormatStrip() {
  return (
    <div className="w-full bg-ink-card border-y border-brand-border py-6 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 md:gap-x-16 text-sm md:text-base font-medium">
          <div className="flex items-center gap-2 text-primary">
            <MonitorPlay className="w-5 h-5 text-gold" />
            <span>100% Online Sessions</span>
          </div>
          
          <div className="hidden md:block w-1.5 h-1.5 rounded-full bg-gold/50" />
          
          <div className="flex items-center gap-2 text-primary">
            <Laptop className="w-5 h-5 text-gold" />
            <span>Zoom / Google Meet</span>
          </div>
          
          <div className="hidden md:block w-1.5 h-1.5 rounded-full bg-gold/50" />
          
          <div className="flex items-center gap-2 text-primary">
            <Clock className="w-5 h-5 text-gold" />
            <span>Flexible Timing</span>
          </div>
        </div>
      </div>
    </div>
  );
}
