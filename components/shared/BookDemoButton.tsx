"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";

import BookDemoModal from "./BookDemoModal";

interface BookDemoButtonProps {
  variant?: "primary" | "outline";
  size?: "default" | "lg" | "sm";
  isLoading?: boolean;
  className?: string;
  showMicroCopy?: boolean;
}

export default function BookDemoButton({
  variant = "primary",
  size = "default",
  isLoading = false,
  className = "",
  showMicroCopy = false,
}: BookDemoButtonProps) {
  const content = (
    <>
      {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      Book Free Demo
      {!isLoading && <ArrowRight className="ml-2 h-4 w-4" />}
    </>
  );

  const buttonClasses = variant === "primary" 
    ? "bg-gold hover:bg-gold-light text-ink font-bold border-none" 
    : "border-gold text-gold hover:bg-gold/10 font-semibold";

  const sizeClasses = {
    sm: "h-9 px-4 text-xs",
    default: "h-11 px-8 text-sm",
    lg: "h-14 px-10 text-lg",
  };

  return (
    <div className={`flex flex-col items-center gap-1.5 ${className}`}>
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full"
      >
        <BookDemoModal>
          <button
            disabled={isLoading}
            className={`inline-flex items-center justify-center whitespace-nowrap rounded-lg font-display uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 w-full relative overflow-hidden group ${buttonClasses} ${sizeClasses[size]}`}
          >
            {variant === "primary" && (
              <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 ease-in-out skew-x-[-20deg]" />
            )}
            <span className="flex items-center relative z-10">{content}</span>
          </button>
        </BookDemoModal>
      </motion.div>
      
      {showMicroCopy && (
        <span className="text-[10px] text-muted-text uppercase tracking-widest font-mono">
          Free · No card required
        </span>
      )}
    </div>
  );
}
