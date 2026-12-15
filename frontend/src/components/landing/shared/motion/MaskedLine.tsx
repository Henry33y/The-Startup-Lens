"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const LINE_TRAVEL = "115%";
const LINE_DURATION_SECONDS = 1.05;
const VIEWPORT_MARGIN = "-40px";

interface MaskedLineProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export default function MaskedLine({
  children,
  delay = 0,
  className,
}: MaskedLineProps) {
  // The observer lives on the clipping wrapper. Observing the sliding line
  // itself never fires, because its translated box stays clipped out of view.
  return (
    <motion.span
      className={cn("-mb-[0.14em] block overflow-hidden pb-[0.14em]", className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: VIEWPORT_MARGIN }}
    >
      <motion.span
        className="block will-change-transform"
        variants={{ hidden: { y: LINE_TRAVEL }, show: { y: 0 } }}
        transition={{
          duration: LINE_DURATION_SECONDS,
          delay,
          ease: [0.16, 1, 0.3, 1] as const,
        }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}
