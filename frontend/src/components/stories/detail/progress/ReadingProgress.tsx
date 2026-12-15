"use client";

import { motion, useScroll, useSpring } from "framer-motion";

const SPRING_CONFIG = { stiffness: 120, damping: 30, mass: 0.3 } as const;

export default function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, SPRING_CONFIG);

  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-tsl-blue"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}
