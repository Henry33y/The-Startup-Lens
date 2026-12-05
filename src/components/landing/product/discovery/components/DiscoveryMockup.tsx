import Image from "next/image";
import { ArrowUpRight, MapPin, Search, SlidersHorizontal } from "lucide-react";
import { DISCOVERY_FILTERS } from "@/components/landing/product/discovery/data/filters";
import { DEMO_STARTUPS } from "@/data/demo/startups";

export default function DiscoveryMockup() {
  const startups = DEMO_STARTUPS.slice(0, 3);

  return (
    <div aria-hidden="true">
      <div className="flex items-center gap-2">
        <div className="flex h-11 flex-1 items-center gap-2.5 rounded-full bg-white/[0.04] px-4 text-[12px] text-white/35">
          <Search className="h-3.5 w-3.5 text-tsl-blue" />
          Search builders, startups, cities...
        </div>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/[0.04]">
          <SlidersHorizontal className="h-3.5 w-3.5 text-white/45" />
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {DISCOVERY_FILTERS.map((filter) => (
          <span
            key={filter.label}
            className={`rounded-full px-3 py-1.5 text-[10px] ${
              filter.active
                ? "bg-tsl-blue font-medium text-black"
                : "bg-white/[0.04] text-white/45"
            }`}
          >
            {filter.label}
          </span>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between text-[9px] uppercase tracking-[0.16em] text-white/25">
        <span>Results</span>
        <span>{startups.length} of 380</span>
      </div>

      <div className="mt-1 divide-y divide-white/[0.06]">
        {startups.map((startup) => (
          <div
            key={startup.id}
            className="flex items-center gap-3 py-3.5"
          >
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl">
              <Image
                src={startup.logoUrl || startup.coverImageUrl || ""}
                alt=""
                fill
                sizes="40px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="text-[12px] font-medium text-white/80">
                  {startup.name}
                </p>
                <span className="rounded-full bg-tsl-blue/[0.08] px-1.5 py-0.5 text-[7px] uppercase text-tsl-blue">
                  {startup.stage}
                </span>
              </div>
              <p className="mt-0.5 line-clamp-1 text-[10px] text-white/35">
                {startup.tagline}
              </p>
            </div>
            <div className="hidden items-center gap-1 text-[9px] text-white/30 sm:flex">
              <MapPin className="h-2.5 w-2.5" />
              {startup.city}
            </div>
            <ArrowUpRight className="h-3 w-3 shrink-0 text-white/25" />
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span className="text-[9px] text-white/30">
          12 hubs · 380 startups · 1,420 builders
        </span>
        <span className="flex items-center gap-1 text-[9px] text-tsl-blue">
          See all results
          <ArrowUpRight className="h-2.5 w-2.5" />
        </span>
      </div>
    </div>
  );
}
