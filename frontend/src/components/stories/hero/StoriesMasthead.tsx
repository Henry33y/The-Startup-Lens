"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import LensRotatingText from "@/components/shared/rotating-text/lens/LensRotatingText";

const CATEGORY_WORDS = ["Founder", "Startup", "Insight", "Ecosystem"];
const ROTATING_PHRASES = [
  "from the build.",
  "from the ground.",
  "from day zero.",
];
const ROTATION_INTERVAL_MS = 3000;
const ENTRANCE_DURATION_SECONDS = 0.8;
const ENTRANCE_OFFSET_PX = 20;
const COPY_DELAY_SECONDS = 0.12;
const DETAIL_DELAY_SECONDS = 0.2;
const IMAGE_DELAY_SECONDS = 0.28;
const IMAGE_RISE_PX = 24;
const EASE = [0.16, 1, 0.3, 1] as const;

export default function StoriesMasthead() {
  return (
    <section className="relative overflow-hidden border-b border-tsl-dark-grey/60 pb-16 pt-32 sm:pb-24 sm:pt-40">
      <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.24em] text-tsl-grey">
            <span className="h-1.5 w-1.5 rounded-full bg-tsl-blue" />
            The Journal
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[10px] uppercase tracking-[0.18em] text-tsl-grey">
            <span>Vol. 01</span>
            <span>{new Date().getFullYear()}</span>
            <span>12 hubs</span>
          </div>
        </div>

        <motion.h1
          className="mt-10 max-w-5xl font-inter text-[clamp(3rem,8vw,7rem)] font-semibold leading-[1.22] tracking-[-0.06em] text-tsl-white"
          initial={{ opacity: 0, y: ENTRANCE_OFFSET_PX }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: ENTRANCE_DURATION_SECONDS, ease: EASE }}
        >
          Stories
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
          The people, ideas, experiments and lessons behind Africa&apos;s
          emerging startups.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] uppercase tracking-[0.18em] text-tsl-grey"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: ENTRANCE_DURATION_SECONDS, delay: DETAIL_DELAY_SECONDS }}
        >
          {CATEGORY_WORDS.map((word, index) => (
            <span key={word} className="flex items-center gap-3">
              {word}
              {index < CATEGORY_WORDS.length - 1 && (
                <span className="text-tsl-grey/40">/</span>
              )}
            </span>
          ))}
        </motion.div>

        <motion.div
          className="relative mt-14 aspect-[16/9] overflow-hidden rounded-[28px] sm:aspect-[21/9]"
          initial={{ opacity: 0, y: IMAGE_RISE_PX }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: ENTRANCE_DURATION_SECONDS,
            delay: IMAGE_DELAY_SECONDS,
            ease: EASE,
          }}
        >
          <Image
            src="/logos/stories-hero.jpg"
            alt="African builders and creators documenting their work"
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-cover object-center grayscale-[15%]"
          />
          <span className="absolute bottom-4 left-4 bg-tsl-black px-3 py-1.5 text-[9px] uppercase tracking-[0.18em] text-tsl-white-soft/70">
            Field notes from the continent
          </span>
        </motion.div>
      </div>
    </section>
  );
}
