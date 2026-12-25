"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { Builder, JourneyEntry } from "@/types";

interface BuilderJourneyProps {
  journeys?: JourneyEntry[];
  builder?: Builder;
}

export default function BuilderJourney({
  journeys = [],
  builder,
}: BuilderJourneyProps) {
  return (
    <section className="pt-36 sm:pt-48 lg:pt-56 pb-24 sm:pb-32 bg-tsl-black border-y border-tsl-dark-grey/40 relative overflow-hidden">
      <div className="max-w-container mx-auto px-6 sm:px-10 lg:px-16 xl:px-20">

        <div className="w-full flex justify-center mb-8 sm:mb-12 pb-2">
          <span className="font-mono text-base sm:text-lg uppercase tracking-widest text-tsl-white font-semibold border-b-2 border-tsl-white pb-1 inline-block">
            SIGNATURE FEATURE
          </span>
        </div>

        <div className="max-w-3xl mb-16 space-y-4">
          <h2 className="heading-section text-tsl-white">
            SUCCESS ISN&apos;T THE STARTING POINT.
          </h2>
          <p className="text-tsl-grey text-base sm:text-lg font-sans">
            Every breakthrough is preceded by months of quiet execution.{" "}
            {builder
              ? `Follow the living timeline of ${builder.displayName} building ${builder.startupName}.`
              : "Follow the living timeline of builders turning ideas into products."}
          </p>
        </div>

        <div className="relative border-l-2 border-tsl-dark-grey/80 ml-4 sm:ml-8 pl-6 sm:pl-12 space-y-12 my-8">

          <div className="absolute top-0 bottom-0 left-[-2px] w-[2px] bg-gradient-to-b from-tsl-blue via-tsl-blue/50 to-transparent pointer-events-none" />

          {journeys.map((entry, idx) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="relative group"
            >

              <div className="absolute top-1 -left-[31px] sm:-left-[55px] w-5 h-5 rounded-full bg-tsl-surface border-2 border-tsl-blue flex items-center justify-center group-hover:scale-110 transition-transform">
                <div className="w-1.5 h-1.5 rounded-full bg-tsl-blue" />
              </div>

              <div className="surface-card p-6 sm:p-8 space-y-3 max-w-3xl">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 bg-tsl-surface border border-tsl-dark-grey text-xs font-mono font-bold text-tsl-blue uppercase tracking-wider">
                    {entry.date}
                  </span>
                  <span className="text-xs font-mono text-tsl-grey uppercase">
                    TYPE: {entry.type.toUpperCase()}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-tsl-white group-hover:text-tsl-blue transition-colors">
                  {entry.title}
                </h3>

                <p className="text-tsl-white-soft/80 text-sm sm:text-base font-sans leading-relaxed">
                  {entry.description}
                </p>
              </div>
            </motion.div>
          ))}
          {journeys.length === 0 && (
            <p className="text-sm font-sans text-tsl-grey">
              No build log entries published yet.
            </p>
          )}
        </div>

        <div className="pt-12 text-center flex flex-col items-center">
          <p className="text-sm font-mono text-tsl-grey mb-4">
            WANT YOUR BUILDER JOURNEY DOCUMENTED IN REAL-TIME?
          </p>
          <Link
            href="/signup"
            className="inline-flex items-center space-x-2 px-8 py-4 bg-tsl-white text-tsl-black font-display font-bold text-xs tracking-widest uppercase hover:bg-tsl-blue transition-colors shadow-[0_0_20px_rgba(255,255,255,0.1)]"
          >
            <span>START DOCUMENTING YOUR JOURNEY</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
