"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import LensRotatingText from "@/components/shared/rotating-text/lens/LensRotatingText";
import type { PublicStartup } from "@/lib/api/public";

const HERO_IMAGE = "/logos/pexels-kingjulas-10353711 (1).jpg";
const ROTATING_PHRASES = [
  "everyday life.",
  "the market.",
  "what's next.",
];
const ROTATION_INTERVAL_MS = 3000;
const ENTRANCE_DURATION_SECONDS = 0.8;
const ENTRANCE_OFFSET_PX = 20;
const COPY_DELAY_SECONDS = 0.12;
const DETAIL_DELAY_SECONDS = 0.2;
const STATS_DELAY_OFFSET_SECONDS = 0.06;
const EASE = [0.16, 1, 0.3, 1] as const;

interface StartupsMastheadProps {
  startups: PublicStartup[];
}

export default function StartupsMasthead({
  startups,
}: StartupsMastheadProps) {
  const cities = Array.from(
    new Set(startups.map((startup) => startup.city).filter(Boolean))
  );
  const countries = Array.from(
    new Set(startups.map((startup) => startup.country))
  );

  return (
    <section className="relative overflow-hidden pb-16 pt-44 sm:pb-24 sm:pt-52 lg:pt-56">
      <div className="lens-fade-y absolute inset-0">
        <Image
          src={HERO_IMAGE}
          alt=""
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-center opacity-50 grayscale-[35%]"
        />
        <div className="absolute inset-0 bg-tsl-black/50" />
      </div>

      <div className="relative mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.24em] text-tsl-grey">
            <span className="h-1.5 w-1.5 rounded-full bg-tsl-blue" />
            The Index
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[10px] uppercase tracking-[0.18em] text-tsl-grey">
            <span>Vol. 01</span>
            <span>{new Date().getFullYear()}</span>
            <span>{startups.length} ventures</span>
          </div>
        </div>

        <motion.h1
          className="mt-10 max-w-5xl font-inter text-[clamp(2.8rem,7.4vw,6.6rem)] font-semibold leading-[1.22] tracking-[-0.06em] text-tsl-white"
          initial={{ opacity: 0, y: ENTRANCE_OFFSET_PX }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: ENTRANCE_DURATION_SECONDS, ease: EASE }}
        >
          Ideas shaping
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
          The problems people live with, the founders building around them, and
          the reality on the ground before anyone calls it a market.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] uppercase tracking-[0.18em] text-tsl-grey"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: ENTRANCE_DURATION_SECONDS,
            delay: DETAIL_DELAY_SECONDS,
          }}
        >
          {cities.map((city, index) => (
            <span key={city} className="flex items-center gap-3">
              {city}
              {index < cities.length - 1 && (
                <span className="text-tsl-grey/40">/</span>
              )}
            </span>
          ))}
        </motion.div>

        <motion.dl
          className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-[24px] bg-tsl-dark-grey/60 sm:grid-cols-3"
          initial={{ opacity: 0, y: ENTRANCE_OFFSET_PX }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: ENTRANCE_DURATION_SECONDS,
            delay: DETAIL_DELAY_SECONDS + STATS_DELAY_OFFSET_SECONDS,
            ease: EASE,
          }}
        >
          <div className="bg-tsl-surface-elevated p-6 sm:p-8">
            <dt className="text-[10px] uppercase tracking-[0.2em] text-tsl-grey">
              Documented
            </dt>
            <dd className="mt-3 font-display text-4xl font-bold tracking-[-0.03em] text-tsl-white">
              {startups.length}
            </dd>
            <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-tsl-blue">
              startups
            </p>
          </div>
          <div className="bg-tsl-surface-elevated p-6 sm:p-8">
            <dt className="text-[10px] uppercase tracking-[0.2em] text-tsl-grey">
              On the ground
            </dt>
            <dd className="mt-3 font-display text-4xl font-bold tracking-[-0.03em] text-tsl-white">
              {cities.length}
            </dd>
            <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-tsl-blue">
              cities
            </p>
          </div>
          <div className="bg-tsl-surface-elevated p-6 sm:p-8">
            <dt className="text-[10px] uppercase tracking-[0.2em] text-tsl-grey">
              Across
            </dt>
            <dd className="mt-3 font-display text-4xl font-bold tracking-[-0.03em] text-tsl-white">
              {countries.length}
            </dd>
            <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-tsl-blue">
              countries
            </p>
          </div>
        </motion.dl>
      </div>
    </section>
  );
}
