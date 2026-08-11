"use client";

import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import DemoBookingForm from "@/components/forms/DemoBookingForm";

interface BookDemoModalProps {
  children: React.ReactNode;
}

export default function BookDemoModal({ children }: BookDemoModalProps) {
  return (
    <Dialog>
      <DialogTrigger render={children as React.ReactElement}>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] p-0 bg-transparent border-none overflow-hidden rounded-3xl">
        <div className="bg-ink-card p-6 md:p-8 relative">
          <DemoBookingForm isModal={true} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
