"use client";

import { motion } from "framer-motion";
import LensRotatingText from "@/components/shared/rotating-text/lens/LensRotatingText";
import ReticleField from "@/components/discovery/hero/ReticleField";
import type { Builder, Story } from "@/types";
import type { PublicStartup } from "@/lib/api/public";

const ENTRANCE_DURATION_SECONDS = 0.8;
const ENTRANCE_OFFSET_PX = 20;
const COPY_DELAY_SECONDS = 0.12;
const STATS_DELAY_SECONDS = 0.2;
const EASE = [0.16, 1, 0.3, 1] as const;
const ROTATING_PHRASES = [
  "closer.",
  "at builders.",
  "at startups.",
  "at stories.",
];
const ROTATION_INTERVAL_MS = 2600;

interface DiscoveryMastheadProps {
  builders: Builder[];
  startups: PublicStartup[];
  stories: Story[];
}

export default function DiscoveryMasthead({
  builders,
  startups,
  stories,
}: DiscoveryMastheadProps) {
  const cities = new Set<string>([
    ...builders.flatMap((builder) => (builder.city ? [builder.city] : [])),
    ...startups.flatMap((startup) => (startup.city ? [startup.city] : [])),
  ]);

  const stats = [
    { label: "Builders", value: builders.length },
    { label: "Ventures", value: startups.length },
    { label: "Stories", value: stories.length },
    { label: "Cities", value: cities.size },
  ];

  return (
    <section className="relative overflow-hidden pb-16 pt-36 sm:pb-20 sm:pt-48 lg:pt-52">
      <ReticleField />

      <div className="relative mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <motion.div
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: ENTRANCE_DURATION_SECONDS, ease: EASE }}
        >
          <div className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.24em] text-tsl-grey">
            <span className="h-1.5 w-1.5 rounded-full bg-tsl-blue" />
            The Discovery Lens
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[10px] uppercase tracking-[0.18em] text-tsl-grey">
            <span>Vol. 01</span>
            <span>{new Date().getFullYear()}</span>
            <span>Across Africa</span>
          </div>
        </motion.div>

        <motion.h1
          className="mt-10 max-w-5xl font-inter text-[clamp(3.2rem,9vw,8rem)] font-semibold leading-[1.2] tracking-[-0.06em] text-tsl-white"
          initial={{ opacity: 0, y: ENTRANCE_OFFSET_PX }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: ENTRANCE_DURATION_SECONDS, ease: EASE }}
        >
          Look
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
          One index for the builders, ventures, and stories shaping Africa.
          Search the whole lens, or follow one thread at a time.
        </motion.p>

        <motion.dl
          className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-tsl-dark-grey/60 pt-8 sm:grid-cols-4"
          initial={{ opacity: 0, y: ENTRANCE_OFFSET_PX }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: ENTRANCE_DURATION_SECONDS,
            delay: STATS_DELAY_SECONDS,
            ease: EASE,
          }}
        >
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="text-[10px] uppercase tracking-[0.2em] text-tsl-grey">
                {stat.label}
              </dt>
              <dd className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-tsl-white sm:text-4xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
