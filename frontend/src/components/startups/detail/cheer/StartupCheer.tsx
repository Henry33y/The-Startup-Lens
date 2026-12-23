"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Heart } from "lucide-react";
import Reveal from "@/components/shared/motion/Reveal";
import { cheerStartupApi } from "@/lib/api/builders";

const HEART_SPRING = { type: "spring", stiffness: 420, damping: 16 } as const;
const COUNT_DURATION_SECONDS = 0.18;

interface StartupCheerProps {
  startupId?: string;
  startupName: string;
  initialCheers: number;
}

export default function StartupCheer({
  startupId,
  startupName,
  initialCheers,
}: StartupCheerProps) {
  const [isCheering, setIsCheering] = useState(false);
  const [cheers, setCheers] = useState(initialCheers);
  const reducedMotion = useReducedMotion();

  const toggleCheer = async () => {
    const nextIsCheering = !isCheering;
    setCheers((current) => current + (nextIsCheering ? 1 : -1));
    setIsCheering(nextIsCheering);

    if (nextIsCheering && startupId) {
      const updated = await cheerStartupApi(startupId);
      if (updated) {
        setCheers(updated.cheersCount);
      }
    }
  };

  return (
    <Reveal>
      <section className="rounded-[28px] bg-tsl-surface-elevated p-6 sm:p-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-tsl-blue">
              <span className="h-1.5 w-1.5 rounded-full bg-tsl-blue" />
              Community signal
            </p>
            <p className="mt-3 font-inter text-2xl font-semibold tracking-[-0.03em] text-tsl-white sm:text-3xl">
              <motion.span
                key={cheers}
                initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: COUNT_DURATION_SECONDS }}
                className="inline-block font-display text-4xl font-bold tracking-[-0.04em] text-tsl-blue sm:text-5xl"
              >
                {cheers}
              </motion.span>{" "}
              cheers for {startupName}
            </p>
            <p className="mt-2 max-w-md font-inter text-sm leading-relaxed text-tsl-grey">
              Let the founders know the work matters. Every cheer is a signal
              that people want this problem solved.
            </p>
          </div>

          <button
            type="button"
            onClick={toggleCheer}
            aria-pressed={isCheering}
            aria-label={
              isCheering
                ? `Remove your cheer for ${startupName}`
                : `Cheer for ${startupName}`
            }
            className={`group inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full px-6 py-3.5 font-display text-[10px] font-bold uppercase tracking-[0.18em] transition-colors duration-300 ${
              isCheering
                ? "bg-tsl-blue text-tsl-black"
                : "bg-white/[0.06] text-tsl-white hover:bg-white/[0.12]"
            }`}
          >
            <motion.span
              animate={
                reducedMotion
                  ? undefined
                  : { scale: isCheering ? [1, 1.35, 1] : 1 }
              }
              transition={HEART_SPRING}
              className="flex"
            >
              <Heart
                className={`h-4 w-4 ${
                  isCheering ? "fill-current" : ""
                }`}
              />
            </motion.span>
            {isCheering ? "You cheered" : "Cheer them on"}
          </button>
        </div>
      </section>
    </Reveal>
  );
}
