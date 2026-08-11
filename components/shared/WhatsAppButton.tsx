"use client";

import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function WhatsAppButton() {
  const phoneNumber = "919000000000"; // Placeholder
  const message = "Hi ClearKaro, I'm interested in booking a free demo class.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg hover:scale-110 transition-transform group"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ y: -5 }}
    >
      <div className="absolute inset-0 rounded-full border-2 border-gold animate-pulse opacity-50" />
      <MessageCircle size={32} className="relative z-10" />
      
      {/* Tooltip */}
      <span className="absolute right-16 bg-ink-card text-gold text-xs font-medium px-3 py-1.5 rounded-lg border border-brand-border opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl">
        Chat with us
      </span>
    </motion.a>
  );
}
