"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { JourneyEntry } from "@/types";

const RAIL_SPRING = { stiffness: 55, damping: 20, mass: 0.4 } as const;
const VIEWPORT_MARGIN = "-18% 0px -18% 0px";
const ENTRY_EASE = [0.16, 1, 0.3, 1] as const;

interface JourneyTimelineProps {
  entries: JourneyEntry[];
}

export default function JourneyTimeline({ entries }: JourneyTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 70%", "end 55%"],
  });
  const lineProgress = useSpring(scrollYProgress, RAIL_SPRING);

  return (
    <div ref={containerRef} className="relative mt-8">
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 top-0 w-px bg-tsl-dark-grey/50"
      />
      <motion.span
        aria-hidden="true"
        className="absolute bottom-0 left-0 top-0 w-px origin-top bg-tsl-blue"
        style={{ scaleY: shouldReduceMotion ? 1 : lineProgress }}
      />

      <div className="space-y-8">
        {entries.map((entry, index) => {
          const isCurrent = entry.date.trim().toUpperCase() === "NOW";

          return (
            <motion.article
              key={entry.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: VIEWPORT_MARGIN }}
              transition={{
                duration: 0.55,
                delay: Math.min(index * 0.05, 0.25),
                ease: ENTRY_EASE,
              }}
              className="group relative pl-10 sm:pl-14"
            >
              <motion.span
                aria-hidden="true"
                className="absolute left-0 top-[11px] h-px w-10 origin-left bg-tsl-blue/40 sm:w-14"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: 0.2 + index * 0.05,
                  ease: ENTRY_EASE,
                }}
              />

              <MilestoneDot
                index={index}
                isCurrent={isCurrent}
                isReduced={Boolean(shouldReduceMotion)}
              />

              <div className="rounded-2xl bg-white/[0.03] p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-tsl-blue">
                    {isCurrent && (
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="absolute inline-flex h-full w-full rounded-full bg-tsl-blue" />
                        {!shouldReduceMotion && (
                          <motion.span
                            className="absolute inline-flex h-full w-full rounded-full border border-tsl-blue"
                            animate={{ scale: [1, 2.6], opacity: [0.8, 0] }}
                            transition={{
                              duration: 1.6,
                              repeat: Infinity,
                              ease: "easeOut",
                            }}
                          />
                        )}
                      </span>
                    )}
                    {entry.date}
                  </span>
                  <span className="rounded-full bg-white/[0.04] px-2.5 py-1 text-[9px] uppercase tracking-[0.14em] text-tsl-grey">
                    {entry.type}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-lg font-bold uppercase leading-tight tracking-[-0.01em] text-tsl-white transition-colors duration-300 group-hover:text-tsl-blue">
                  {entry.title}
                </h3>

                <p className="mt-2 font-inter text-sm leading-relaxed text-tsl-white-soft/75">
                  {entry.description}
                </p>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}

interface MilestoneDotProps {
  index: number;
  isCurrent: boolean;
  isReduced: boolean;
}

function MilestoneDot({ index, isCurrent, isReduced }: MilestoneDotProps) {
  return (
    <span className="pointer-events-none absolute left-0 top-1.5 flex h-5 w-5 -translate-x-1/2 items-center justify-center">
      {!isReduced && (
        <motion.span
          aria-hidden="true"
          className="absolute inset-0 rounded-full border border-tsl-blue/70"
          animate={{ scale: [0.55, 2.2], opacity: [0.6, 0] }}
          transition={{
            duration: isCurrent ? 1.8 : 2.8,
            repeat: Infinity,
            repeatDelay: isCurrent ? 0.1 : 1.4,
            delay: isCurrent ? 0 : index * 0.5,
            ease: "easeOut",
          }}
        />
      )}

      {!isReduced && isCurrent && (
        <motion.span
          aria-hidden="true"
          className="absolute inset-0 rounded-full border border-tsl-blue"
          animate={{ scale: [0.4, 2.8], opacity: [0.85, 0] }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: "easeOut",
            delay: 0.55,
          }}
        />
      )}

      <motion.span
        aria-hidden="true"
        className={`relative block rounded-full bg-tsl-blue ${
          isCurrent ? "h-3 w-3" : "h-2.5 w-2.5"
        }`}
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: VIEWPORT_MARGIN }}
        transition={{
          type: "spring",
          stiffness: 420,
          damping: 16,
          delay: 0.1 + index * 0.06,
        }}
      />
    </span>
  );
}
