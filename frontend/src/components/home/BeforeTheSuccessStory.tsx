"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Builder, JourneyEntry } from "@/types";

interface BeforeTheSuccessStoryProps {
  journeys?: JourneyEntry[];
  builder?: Builder;
}

export default function BeforeTheSuccessStory({
  journeys = [],
  builder,
}: BeforeTheSuccessStoryProps) {
  return (
    <section className="pt-16 sm:pt-20 lg:pt-24 pb-20 sm:pb-28 bg-tsl-black relative overflow-hidden">
      <div className="max-w-container mx-auto px-6 sm:px-10 lg:px-16 xl:px-20">

        <div className="w-full flex justify-center mb-8 sm:mb-12 pb-2">
          <span className="font-mono text-base sm:text-lg uppercase tracking-widest text-tsl-white font-semibold border-b-2 border-tsl-white pb-1 inline-block">
            THE PROCESS
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-20 space-y-4 md:space-y-0">
          <div className="max-w-2xl space-y-3">
            <h2 className="heading-section text-tsl-white">
              BEFORE THE SUCCESS STORY.
            </h2>
            <p className="text-tsl-white-soft/80 text-lg sm:text-xl font-sans font-light">
              Follow the process, not just the outcome.
            </p>
          </div>

          <Link
            href={builder ? `/builders/${builder.username}` : "/builders"}
            className="inline-flex items-center space-x-2 text-xs font-mono font-semibold uppercase tracking-widest text-tsl-blue hover:text-tsl-white transition-colors group"
          >
            <span>VIEW BUILDER JOURNEY</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {journeys.length === 0 ? (
          <p className="text-sm font-sans text-tsl-grey">
            No build log entries published yet.
          </p>
        ) : (
          <div className="relative pt-6 sm:pt-8">
            <div className="hidden lg:block absolute top-[19px] left-4 right-4 h-[1px] bg-tsl-dark-grey/60 pointer-events-none" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6 relative z-10">
              {journeys.slice(0, 5).map((entry, idx) => {
                const isActive = idx === journeys.slice(0, 5).length - 1;

                return (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className="space-y-3 flex flex-col items-start"
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-4 h-4 rounded-full border flex items-center justify-center transition-all ${
                          isActive
                            ? "bg-tsl-blue border-tsl-blue"
                            : "bg-tsl-surface border-tsl-dark-grey"
                        }`}
                      >
                        {isActive ? (
                          <span className="w-1.5 h-1.5 rounded-full bg-tsl-black" />
                        ) : (
                          <span className="w-1 h-1 rounded-full bg-tsl-grey" />
                        )}
                      </div>

                      <span className="text-xs font-mono text-tsl-grey tracking-widest uppercase">
                        {entry.date}
                      </span>
                    </div>

                    <div
                      className={`font-display text-lg sm:text-xl font-bold uppercase tracking-tight ${
                        isActive ? "text-tsl-blue" : "text-tsl-white"
                      }`}
                    >
                      {entry.title}
                    </div>

                    <p className="text-xs text-tsl-grey font-sans leading-relaxed max-w-[220px]">
                      {entry.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {builder && (
              <div className="mt-14 pt-6 border-t border-tsl-dark-grey/40 text-[11px] font-mono text-tsl-grey">
                FEATURING {builder.displayName.toUpperCase()} • {builder.startupName.toUpperCase()} BUILD JOURNEY
                {builder.city ? ` (${builder.city.toUpperCase()}, ${builder.country.toUpperCase()})` : ""}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
