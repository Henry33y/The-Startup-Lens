"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import HighlightText from "@/components/landing/shared/highlight/HighlightText";
import {
  HERO_MESSAGES,
  MESSAGE_INTERVAL_MS,
  MESSAGE_TRANSITION_SECONDS,
  MUTED_LINE_DELAY_SECONDS,
} from "@/components/landing/hero/headline/data/messages";

const SLIDE_OFFSET = "105%";

export default function RotatingHeadline() {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState(0);

  // Every phrase stays mounted in one grid cell so the hero never reflows when
  // the copy changes. Each line is clipped separately, which lets the lead and
  // the highlighted line roll out one after the other instead of as a block.
  useEffect(() => {
    if (reduceMotion) return;

    const timer = window.setInterval(() => {
      setPreviousIndex(activeIndex);
      setActiveIndex((index) => (index + 1) % HERO_MESSAGES.length);
    }, MESSAGE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [activeIndex, reduceMotion]);

  const linePosition = (index: number) => {
    if (index === activeIndex) return "0%";
    if (index === previousIndex) return `-${SLIDE_OFFSET}`;
    return SLIDE_OFFSET;
  };

  return (
    <h1 className="grid font-inter text-[clamp(2.85rem,7.2vw,6.5rem)] font-semibold leading-[0.98] tracking-[-0.055em]">
      {HERO_MESSAGES.map((message, index) => {
        const isActive = index === activeIndex;

        return (
          <span
            key={message.id}
            className="col-start-1 row-start-1 block"
            aria-hidden={!isActive}
          >
            <span className="block overflow-hidden pb-[0.08em]">
              <motion.span
                className="block text-tsl-white"
                initial={false}
                animate={{ y: linePosition(index) }}
                transition={{
                  duration: MESSAGE_TRANSITION_SECONDS,
                  ease: [0.16, 1, 0.3, 1] as const,
                }}
              >
                {message.lead}
              </motion.span>
            </span>

            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={false}
                animate={{ y: linePosition(index) }}
                transition={{
                  duration: MESSAGE_TRANSITION_SECONDS,
                  delay: MUTED_LINE_DELAY_SECONDS,
                  ease: [0.16, 1, 0.3, 1] as const,
                }}
              >
                <HighlightText>{message.muted}</HighlightText>
              </motion.span>
            </span>
          </span>
        );
      })}
    </h1>
  );
}
