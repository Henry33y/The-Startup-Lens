"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Builder } from "@/types";
import LensRotatingText from "@/components/shared/rotating-text/lens/LensRotatingText";
import RadarScope from "@/components/builders/hero/RadarScope";

const ROTATING_PHRASES = [
  "on radar.",
  "in the open.",
  "on the rise.",
];
const ROTATION_INTERVAL_MS = 3000;
const ENTRANCE_DURATION_SECONDS = 0.8;
const ENTRANCE_OFFSET_PX = 20;
const COPY_DELAY_SECONDS = 0.12;
const DETAIL_DELAY_SECONDS = 0.2;
const RADAR_DELAY_SECONDS = 0.26;
const EASE = [0.16, 1, 0.3, 1] as const;

interface BuildersMastheadProps {
  builders: Builder[];
}

export default function BuildersMasthead({ builders }: BuildersMastheadProps) {
  const hubs = Array.from(
    new Set(
      builders
        .map((builder) => builder.city)
        .filter((city): city is string => Boolean(city))
    )
  );

  return (
    <section className="lens-panel-light relative overflow-hidden pb-14 pt-32 sm:pb-20 sm:pt-40">
      <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <motion.div
              className="flex flex-wrap items-center gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: ENTRANCE_DURATION_SECONDS, ease: EASE }}
            >
              <span className="lens-eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-tsl-blue" />
                On the radar
              </span>
              <span className="lens-chip">
                {builders.length} profiles · updated continuously
              </span>
            </motion.div>

            <motion.h1
              className="mt-10 max-w-4xl font-inter text-[clamp(3rem,8vw,7rem)] font-semibold leading-[1.08] tracking-[-0.06em] text-tsl-white"
              initial={{ opacity: 0, y: ENTRANCE_OFFSET_PX }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: ENTRANCE_DURATION_SECONDS, ease: EASE }}
            >
              Builders
              <br />
              <LensRotatingText
                texts={ROTATING_PHRASES}
                rotationInterval={ROTATION_INTERVAL_MS}
              />
            </motion.h1>

            <motion.p
              className="mt-8 max-w-xl font-inter text-base leading-relaxed text-tsl-white-soft/75 sm:text-lg"
              initial={{ opacity: 0, y: ENTRANCE_OFFSET_PX }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: ENTRANCE_DURATION_SECONDS,
                delay: COPY_DELAY_SECONDS,
                ease: EASE,
              }}
            >
              The operators, engineers and visionaries building Africa&apos;s
              next generation of technological infrastructure. Follow their
              unpolished journeys from day zero.
            </motion.p>

            <motion.div
              className="mt-10 flex flex-wrap items-center gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: ENTRANCE_DURATION_SECONDS,
                delay: DETAIL_DELAY_SECONDS,
              }}
            >
              {hubs.map((hub) => (
                <span key={hub} className="lens-chip">
                  {hub}
                </span>
              ))}
            </motion.div>

            <motion.div
              className="mt-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: ENTRANCE_DURATION_SECONDS,
                delay: DETAIL_DELAY_SECONDS,
              }}
            >
              <Link
                href="#directory"
                className="lens-btn lens-btn-primary group"
              >
                Explore the directory
                <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
              </Link>
            </motion.div>
          </div>

          <motion.div
            className="lens-chrome-dark rounded-[2rem] bg-[#0A0F18] p-5 shadow-[0_28px_60px_-30px_rgba(2,20,38,0.65)] sm:p-7 lg:col-span-5"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: ENTRANCE_DURATION_SECONDS,
              delay: RADAR_DELAY_SECONDS,
              ease: EASE,
            }}
          >
            <RadarScope builders={builders} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
