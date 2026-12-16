"use client";

import { useState } from "react";
import Icon from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    q: "Do sculptural candles require a tray?",
    a: "Yes, absolutely! Because our candles feature organic silhouettes, they pool uniquely like sculptural drips. We recommend placing them on a flat ceramic coaster or heat-proof candle plate before lighting.",
  },
  {
    q: "How should I trim the cotton wick?",
    a: "Always trim the wick to 1/4 inch (6mm) before every single burn. This prevents flame flare-ups and ensures a gentle, consistent burn pool without soot.",
  },
  {
    q: "Are these candles safe around pets?",
    a: "Yes! We exclusively formulate using pure coconut-soy wax and non-toxic phthalate-free fragrance oils with zero petroleum or chemical additives. Keep burning candles safely out of paw reach.",
  },
];

export default function FaqList() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {FAQS.map((item, i) => {
        const open = openIndex === i || false;
        return (
          <div
            key={item.q}
            className="bg-surface-container-low rounded-2xl overflow-hidden transition-all duration-200"
          >
            <button
              type="button"
              aria-expanded={open}
              aria-controls={`faq-answer-${i}`}
              onClick={() => setOpenIndex(open ? null : i)}
              className="w-full p-4 flex items-center justify-between text-left font-headline font-bold text-sm sm:text-base text-on-surface"
            >
              <span>{item.q}</span>
              <Icon
                name="expand_more"
                className={cn("text-primary text-xl transition-transform duration-200", open && "rotate-180")}
              />
            </button>
            <div
              id={`faq-answer-${i}`}
              className={cn(
                "px-4 pb-4 text-xs sm:text-sm text-on-surface-variant font-medium leading-relaxed",
                open ? "block" : "hidden",
              )}
            >
              {item.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
