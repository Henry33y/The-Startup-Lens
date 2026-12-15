import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/shared/section-heading/SectionHeading";
import {
  buildCountrySummaries,
  buildSectorSummaries,
} from "@/components/discovery/sections/browse/model/browseIndex";
import type { StoryStartup } from "@/data/startupsStoryData";
import type { Builder } from "@/types";

const ORDER_MIN_LENGTH = 2;

interface BrowseIndexProps {
  builders: Builder[];
  startups: StoryStartup[];
}

export default function BrowseIndex({
  builders,
  startups,
}: BrowseIndexProps) {
  const sectors = buildSectorSummaries(startups);
  const countries = buildCountrySummaries(builders, startups);

  return (
    <section className="relative bg-tsl-black-soft py-20 sm:py-24">
      <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <SectionHeading
          eyebrow="Follow a thread"
          title="Browse the index."
          description="Start with a sector or a country, then follow the work back to the people doing it."
        />

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="text-[10px] uppercase tracking-[0.24em] text-tsl-grey">
              By sector
            </p>

            <div className="mt-4 divide-y divide-tsl-dark-grey/60 border-y border-tsl-dark-grey/60">
              {sectors.map((sector, index) => (
                <Link
                  key={sector.name}
                  href={`/startups?category=${encodeURIComponent(sector.name)}`}
                  className="group flex items-center gap-4 py-4 transition-colors duration-200 hover:bg-white/[0.03]"
                >
                  <span className="w-7 shrink-0 font-mono text-[10px] font-semibold tracking-[0.16em] text-tsl-blue">
                    {String(index + 1).padStart(ORDER_MIN_LENGTH, "0")}
                  </span>

                  <span className="min-w-0 flex-1 font-display text-base font-bold uppercase leading-[1.1] tracking-[-0.02em] text-tsl-white transition-colors duration-200 group-hover:text-tsl-blue sm:text-xl">
                    {sector.name}
                  </span>

                  <span className="shrink-0 text-[10px] uppercase tracking-[0.16em] text-tsl-grey">
                    {sector.ventures}{" "}
                    {sector.ventures === 1 ? "venture" : "ventures"}
                  </span>

                  <ArrowUpRight className="h-4 w-4 shrink-0 text-tsl-grey transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-tsl-blue" />
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-[10px] uppercase tracking-[0.24em] text-tsl-grey">
                By country
              </p>
              <p className="text-[9px] uppercase tracking-[0.14em] text-tsl-grey/70">
                Ventures / Builders
              </p>
            </div>

            <div className="mt-4 divide-y divide-tsl-dark-grey/60 border-y border-tsl-dark-grey/60">
              {countries.map((country) => (
                <Link
                  key={country.name}
                  href={`/discover?q=${encodeURIComponent(country.name)}`}
                  className="group flex items-center gap-3 py-4 transition-colors duration-200 hover:bg-white/[0.03]"
                >
                  <span aria-hidden className="text-lg leading-none">
                    {country.flag}
                  </span>

                  <span className="min-w-0 flex-1 font-inter text-sm font-medium text-tsl-white transition-colors duration-200 group-hover:text-tsl-blue">
                    {country.name}
                  </span>

                  <span className="shrink-0 text-[9px] uppercase tracking-[0.14em] text-tsl-grey">
                    {country.ventures}V / {country.builders}B
                  </span>

                  <ArrowUpRight className="h-4 w-4 shrink-0 text-tsl-grey transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-tsl-blue" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
