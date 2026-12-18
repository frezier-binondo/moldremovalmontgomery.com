"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

export interface AccordionItem {
  question: string;
  answer: string;
  category?: string;
}

export function FaqAccordion({ items }: { items: AccordionItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3.5">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className={`overflow-hidden rounded-2xl border transition-colors ${
              isOpen
                ? "border-[#0d6e56]/40 bg-white shadow-md shadow-emerald-950/5"
                : "border-slate-200 bg-white hover:border-slate-300"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
            >
              <div>
                {item.category && (
                  <span className="mb-1 inline-block rounded-full bg-[#effaf6] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#0d6e56]">
                    {item.category}
                  </span>
                )}
                <h3 className="text-base font-bold text-[#0d2825] sm:text-lg">{item.question}</h3>
              </div>
              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.22 }}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[#0d6e56]"
              >
                <ChevronDown className="h-5 w-5" />
              </motion.span>
            </button>
            {/* Keep answer mounted in DOM for SEO crawlability while smoothly collapsing */}
            <motion.div
              initial={false}
              animate={{
                height: isOpen ? "auto" : 0,
                opacity: isOpen ? 1 : 0,
              }}
              transition={{ duration: 0.26, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="border-t border-slate-100 px-6 pb-6 pt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                {item.answer}
              </div>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
