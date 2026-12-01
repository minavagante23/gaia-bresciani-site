'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface AccordionItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
}

/**
 * Progressive accordion: answers are always in the DOM (SSR / view-source),
 * so AI crawlers can read costs and practical FAQ text without executing JS.
 * Client JS only toggles open/closed UI state.
 */
export default function Accordion({ items }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${index}`;
        const buttonId = `faq-button-${index}`;

        return (
          <div
            key={index}
            className={`card-base overflow-hidden transition-all duration-300 ${
              isOpen ? 'ring-1 ring-accent/20' : ''
            }`}
          >
            <button
              id={buttonId}
              type="button"
              onClick={() => toggle(index)}
              className="w-full flex items-start justify-between gap-4 p-5 sm:p-6 text-left group"
              aria-expanded={isOpen}
              aria-controls={panelId}
            >
              <span className="font-serif font-semibold text-base sm:text-lg leading-snug text-primary group-hover:text-accent-deep transition-colors pr-2">
                {item.question}
              </span>
              <ChevronDown
                size={20}
                className={`shrink-0 mt-1 text-primary/40 transition-transform duration-300 ${
                  isOpen ? 'rotate-180 text-accent' : ''
                }`}
              />
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.21,0.47,0.32,0.98)] ${
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              }`}
            >
              <div className="min-h-0 overflow-hidden">
                <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                  <div className="h-px bg-primary/[0.06] mb-4" />
                  <p className="text-sm sm:text-base leading-relaxed text-primary-light">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
