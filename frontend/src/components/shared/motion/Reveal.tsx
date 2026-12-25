"use client";

import { motion, useReducedMotion } from "framer-motion";

const REVEAL_DISTANCE = 28;
const REVEAL_DURATION_SECONDS = 0.75;
const VIEWPORT_MARGIN = "-90px";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export default function Reveal({ children, delay = 0, className }: RevealProps) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: REVEAL_DISTANCE }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: VIEWPORT_MARGIN }}
      transition={{
        duration: REVEAL_DURATION_SECONDS,
        delay,
        ease: [0.16, 1, 0.3, 1] as const,
      }}
    >
      {children}
    </motion.div>
  );
}
