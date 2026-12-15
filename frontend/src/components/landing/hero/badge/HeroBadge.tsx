"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useTypewriter } from "@/components/landing/hero/badge/state/useTypewriter";
import { BADGE_TEXT } from "@/components/landing/hero/badge/data/copy";

const BADGE_ENTRANCE_DELAY = "0ms";
const LETTER_RISE_PX = 12;
const LETTER_DURATION_SECONDS = 0.24;

export default function HeroBadge() {
  const visibleText = useTypewriter();
  const reduceMotion = useReducedMotion();
  const characters = BADGE_TEXT.split("");
  const visibleCount = visibleText.length;

  // Every letter keeps its slot from the first paint, so typing never changes
  // the line width or height. Unwritten letters sit hidden and rise into place.
  return (
    <div
      className="lens-rise relative inline-flex font-mono text-[10px] leading-4 tracking-[0.02em] text-tsl-white-soft/70 sm:text-xs lg:text-sm"
      style={{ animationDelay: BADGE_ENTRANCE_DELAY }}
    >
      <span className="sr-only">{BADGE_TEXT}</span>
      <span
        className="flex items-baseline whitespace-nowrap"
        aria-hidden="true"
      >
        {characters.map((character, index) => (
          <motion.span
            key={index}
            className="inline-block"
            initial={false}
            animate={
              index < visibleCount
                ? { y: 0, opacity: 1 }
                : { y: LETTER_RISE_PX, opacity: 0 }
            }
            transition={{
              duration: reduceMotion ? 0 : LETTER_DURATION_SECONDS,
              ease: [0.16, 1, 0.3, 1] as const,
            }}
          >
            {character === " " ? "\u00A0" : character}
          </motion.span>
        ))}
      </span>
    </div>
  );
}
