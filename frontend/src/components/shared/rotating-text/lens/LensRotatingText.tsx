"use client";

import { useReducedMotion } from "framer-motion";
import RotatingText from "@/components/shared/rotating-text/RotatingText";

const HIGHLIGHT_COLOR = "rgba(147, 211, 247, 0.38)";
const HIGHLIGHT_TEXT_COLOR = "#12202F";
const LETTER_STAGGER_SECONDS = 0.02;
const DEFAULT_ROTATION_INTERVAL_MS = 3000;

interface LensRotatingTextProps {
  texts: string[];
  rotationInterval?: number;
  className?: string;
}

// Every masthead uses the same slide, stagger, and soft highlighter swatch
// with a Georgia italic voice, matching the homepage hero. Keeping those
// defaults here means a new page only has to supply its phrases.
export default function LensRotatingText({
  texts,
  rotationInterval = DEFAULT_ROTATION_INTERVAL_MS,
  className,
}: LensRotatingTextProps) {
  const reduceMotion = useReducedMotion();

  return (
    <RotatingText
      texts={texts}
      effect="slide"
      direction="up"
      highlight
      auto={!reduceMotion}
      highlightColor={HIGHLIGHT_COLOR}
      style={{ color: HIGHLIGHT_TEXT_COLOR }}
      rotationInterval={rotationInterval}
      staggerFrom="last"
      staggerDuration={LETTER_STAGGER_SECONDS}
      pauseOnHover
      splitLevelClassName="overflow-hidden pb-[0.14em] -mb-[0.14em]"
      mainClassName={
        className ? `text-rotate-lens lens-serif ${className}` : "text-rotate-lens lens-serif"
      }
    />
  );
}
