"use client";

import { useCallback, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import RotatingText from "@/components/shared/rotating-text/RotatingText";
import HighlightText from "@/components/shared/highlight/HighlightText";
import {
  HERO_MESSAGES,
  MESSAGE_INTERVAL_MS,
  MESSAGE_TRANSITION_SECONDS,
  MUTED_LINE_DELAY_SECONDS,
} from "@/components/landing/hero/headline/data/messages";

const SLIDE_OFFSET = "105%";
const LEAD_TEXTS = HERO_MESSAGES.map((message) => message.lead);
const LEAD_STAGGER_SECONDS = 0.03;
const EASE = [0.16, 1, 0.3, 1] as const;

export default function RotatingHeadline() {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState(0);
  const activeIndexRef = useRef(0);

  const handleNext = useCallback((index: number) => {
    setPreviousIndex(activeIndexRef.current);
    activeIndexRef.current = index;
    setActiveIndex(index);
  }, []);

  const linePosition = (index: number) => {
    if (index === activeIndex) return "0%";
    if (index === previousIndex) return `-${SLIDE_OFFSET}`;
    return SLIDE_OFFSET;
  };

  // The top line flips word by word through RotatingText. The blue line keeps
  // its original masked slide so the highlight block stays visible underneath
  // the copy instead of flipping away with it.
  return (
    <h1 className="font-inter text-[clamp(2.85rem,7.2vw,6.5rem)] font-semibold leading-[0.98] tracking-[-0.055em] text-tsl-white">
      <div className="relative">
        <div className="invisible grid" aria-hidden="true">
          {HERO_MESSAGES.map((message) => (
            <span
              key={message.id}
              className="col-start-1 row-start-1 block"
            >
              {message.lead}
            </span>
          ))}
        </div>

        <div className="absolute inset-0">
          <RotatingText
            texts={LEAD_TEXTS}
            splitBy="words"
            effect="blur"
            blur={8}
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 0 }}
            auto={!reduceMotion}
            rotationInterval={MESSAGE_INTERVAL_MS}
            onNext={handleNext}
            staggerFrom="first"
            staggerDuration={LEAD_STAGGER_SECONDS}
          />
        </div>
      </div>

      <div className="overflow-hidden py-[0.14em]">
        <div className="grid">
          {HERO_MESSAGES.map((message, index) => {
            const isActive = index === activeIndex;

            return (
              <motion.span
                key={message.id}
                className="col-start-1 row-start-1 block"
                aria-hidden={!isActive}
                initial={false}
                animate={{ y: linePosition(index) }}
                transition={{
                  duration: MESSAGE_TRANSITION_SECONDS,
                  delay: MUTED_LINE_DELAY_SECONDS,
                  ease: EASE,
                }}
              >
                <HighlightText>{message.muted}</HighlightText>
              </motion.span>
            );
          })}
        </div>
      </div>
    </h1>
  );
}
