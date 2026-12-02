import Image from "next/image";
import { ArrowUpRight, MapPin, Search, SlidersHorizontal } from "lucide-react";
import { DISCOVERY_FILTERS } from "@/components/landing/product/discovery/data/filters";
import { DEMO_STARTUPS } from "@/data/demo/startups";

export default function DiscoveryMockup() {
  const startups = DEMO_STARTUPS.slice(0, 3);

  return (
    <div className="relative" aria-hidden="true">
      <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#090909] p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3 border-b border-white/5 pb-3">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-tsl-blue/10 text-tsl-blue">
              <Search className="h-3 w-3" />
            </span>
            <div className="flex h-8 min-w-0 items-center rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 text-[10px] text-white/35 sm:w-56">
              Search builders, startups, cities...
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden rounded-md border border-white/10 px-1.5 py-1 text-[9px] text-white/30 sm:block">
              ⌘K
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03]">
              <SlidersHorizontal className="h-3 w-3 text-white/45" />
            </span>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {DISCOVERY_FILTERS.map((filter) => (
            <span
              key={filter.label}
              className={`rounded-full px-2.5 py-1 text-[9px] ${
                filter.active
                  ? "bg-tsl-blue text-black"
                  : "border border-white/[0.08] bg-white/[0.02] text-white/45"
              }`}
            >
              {filter.label}
            </span>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between text-[9px] uppercase tracking-[0.16em] text-white/25">
          <span>Results</span>
          <span>{startups.length} of 380</span>
        </div>

        <div className="mt-2 space-y-2">
          {startups.map((startup) => (
            <div
              key={startup.id}
              className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-2.5"
            >
              <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-lg border border-white/10">
                <Image
                  src={startup.logoUrl || startup.coverImageUrl || ""}
                  alt=""
                  fill
                  sizes="36px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="text-[11px] font-medium text-white/80">
                    {startup.name}
                  </p>
                  <span className="rounded-full border border-tsl-blue/20 bg-tsl-blue/[0.07] px-1.5 py-0.5 text-[7px] uppercase text-tsl-blue">
                    {startup.stage}
                  </span>
                </div>
                <p className="mt-0.5 truncate text-[9px] text-white/35">
                  {startup.tagline}
                </p>
              </div>
              <div className="hidden items-center gap-1 text-[8px] text-white/30 sm:flex">
                <MapPin className="h-2.5 w-2.5" />
                {startup.city}
              </div>
              <ArrowUpRight className="h-3 w-3 shrink-0 text-white/25" />
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3">
          <span className="text-[9px] text-white/30">
            12 hubs · 380 startups · 1,420 builders
          </span>
          <span className="flex items-center gap-1 text-[9px] text-tsl-blue">
            See all results
            <ArrowUpRight className="h-2.5 w-2.5" />
          </span>
        </div>
      </div>

      <div className="lens-float absolute -left-3 bottom-20 hidden rounded-2xl border border-white/10 bg-[#0C0C0C] px-3 py-2.5 sm:block">
        <p className="text-[9px] uppercase tracking-[0.16em] text-tsl-blue">
          Filtered by
        </p>
        <p className="mt-0.5 text-[10px] text-white/60">Accra · MVP</p>
      </div>
    </div>
  );
}
