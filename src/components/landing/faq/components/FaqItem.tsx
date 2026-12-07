"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import type { FaqItemContent } from "@/components/landing/faq/data/faq-items";

const PANEL_DURATION_SECONDS = 0.38;
const PANEL_EASE = [0.16, 1, 0.3, 1] as const;

interface FaqItemProps {
  item: FaqItemContent;
}

export default function FaqItem({ item }: FaqItemProps) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();
  const buttonId = useId();

  return (
    <div className="border-b border-tsl-dark-grey">
      <button
        type="button"
        id={buttonId}
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((open) => !open)}
        className="group flex w-full items-center justify-between gap-6 py-5 text-left"
      >
        <span className="font-inter text-base font-medium text-tsl-white sm:text-lg">
          {item.question}
        </span>
        <span
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-tsl-dark-grey text-tsl-grey transition-all duration-300 group-hover:border-tsl-blue/40 group-hover:text-tsl-blue ${
            isOpen
              ? "rotate-45 border-tsl-blue/40 text-tsl-blue"
              : ""
          }`}
        >
          <Plus className="h-3.5 w-3.5" />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="answer"
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              duration: PANEL_DURATION_SECONDS,
              ease: PANEL_EASE,
            }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl pb-5 font-inter text-sm leading-relaxed text-tsl-grey">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
