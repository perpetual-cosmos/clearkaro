"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";
import SchemaMarkup from "./SchemaMarkup";
import { generateFAQSchema } from "@/lib/schema/jsonld";

interface FAQ {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  faqs: FAQ[];
  title?: string;
}

export default function FAQAccordion({ faqs, title = "Frequently Asked Questions" }: FAQAccordionProps) {
  return (
    <div className="w-full max-w-3xl mx-auto">
      <SchemaMarkup schema={generateFAQSchema(faqs)} />
      
      <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center">{title}</h2>
      
      <Accordion className="space-y-4">
        {faqs.map((faq, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <AccordionItem value={`item-${index}`} className="border border-brand-border bg-ink-card rounded-xl px-6 overflow-hidden data-[state=open]:border-gold/30 transition-colors">
              <AccordionTrigger className="text-left text-lg font-semibold hover:no-underline py-5 text-primary group">
                <span className="flex-1">{faq.question}</span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-text pb-5 text-base leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          </motion.div>
        ))}
      </Accordion>
    </div>
  );
}
