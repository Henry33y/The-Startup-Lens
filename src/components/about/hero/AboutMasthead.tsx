"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Compass, UserPlus } from "lucide-react";
import LensRotatingText from "@/components/shared/rotating-text/lens/LensRotatingText";

const HERO_IMAGE = "/logos/pexels-kingjulas-10353711 (1).jpg";
const ROTATING_PHRASES = ["notice.", "document.", "connect."];
const ROTATION_INTERVAL_MS = 3000;
const CITIES = ["Accra", "Lagos", "Nairobi", "Kigali", "Tunis"];

const ENTRANCE_DURATION_SECONDS = 0.8;
const ENTRANCE_OFFSET_PX = 20;
const COPY_DELAY_SECONDS = 0.12;
const CTA_DELAY_SECONDS = 0.2;
const META_DELAY_SECONDS = 0.28;
const EASE = [0.16, 1, 0.3, 1] as const;

export default function AboutMasthead() {
  return (
    <section className="relative overflow-hidden pb-16 pt-44 sm:pb-20 sm:pt-52 lg:pt-56">
      <div className="lens-fade-y absolute inset-0">
        <Image
          src={HERO_IMAGE}
          alt="The Startup Lens — builders at work"
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-center opacity-60 grayscale-[30%]"
        />
        <div className="absolute inset-0 bg-tsl-black/55" />
      </div>

      <div className="relative mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <motion.div
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: ENTRANCE_DURATION_SECONDS, ease: EASE }}
        >
          <div className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.24em] text-tsl-grey">
            <span className="h-1.5 w-1.5 rounded-full bg-tsl-blue" />
            About the Lens
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[10px] uppercase tracking-[0.18em] text-tsl-grey">
            <span>Vol. 01</span>
            <span>{new Date().getFullYear()}</span>
            <span>Across Africa</span>
          </div>
        </motion.div>

        <motion.h1
          className="mt-10 max-w-5xl font-inter text-[clamp(3rem,8vw,7rem)] font-semibold leading-[1.22] tracking-[-0.06em] text-tsl-white"
          initial={{ opacity: 0, y: ENTRANCE_OFFSET_PX }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: ENTRANCE_DURATION_SECONDS, ease: EASE }}
        >
          Built to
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
          The Startup Lens exists to notice the builders, ideas and journeys
          that are easy to miss, then keep them on the record while they happen.
        </motion.p>

        <motion.div
          className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
          initial={{ opacity: 0, y: ENTRANCE_OFFSET_PX }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: ENTRANCE_DURATION_SECONDS,
            delay: CTA_DELAY_SECONDS,
            ease: EASE,
          }}
        >
          <Link
            href="/discover"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-tsl-blue px-6 py-3.5 font-display text-[10px] font-bold uppercase tracking-[0.18em] text-tsl-black transition-colors duration-300 hover:bg-tsl-white sm:w-auto"
          >
            <Compass className="h-4 w-4" />
            Explore the Lens
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <Link
            href="/signup"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-white/[0.06] px-6 py-3.5 font-display text-[10px] font-bold uppercase tracking-[0.18em] text-tsl-white transition-colors duration-300 hover:bg-white/[0.12] sm:w-auto"
          >
            <UserPlus className="h-4 w-4" />
            Join the Lens
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>

        <motion.div
          className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-tsl-dark-grey/60 pt-6 text-[10px] uppercase tracking-[0.18em] text-tsl-grey"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: ENTRANCE_DURATION_SECONDS,
            delay: META_DELAY_SECONDS,
          }}
        >
          {CITIES.map((city, index) => (
            <span key={city} className="flex items-center gap-4">
              {city}
              {index < CITIES.length - 1 && (
                <span className="text-tsl-grey/40">/</span>
              )}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
