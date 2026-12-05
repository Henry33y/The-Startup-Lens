import Image from "next/image";
import { ArrowUpRight, MapPin, Plus } from "lucide-react";
import {
  PROFILE_STATS,
  PROFILE_TIMELINE,
} from "@/components/landing/product/builder/data/profile-content";
import { DEMO_BUILDERS } from "@/data/demo/builders";

const PROFILE_TABS = ["Build log", "Story", "Drops"];

export default function BuilderProfileMockup() {
  const builder = DEMO_BUILDERS[0];

  return (
    <div aria-hidden="true">
      <div className="flex flex-wrap items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl">
            <Image
              src={builder.avatarUrl}
              alt=""
              fill
              sizes="64px"
              className="object-cover"
            />
          </div>
          <div>
            <p className="font-inter text-xl font-semibold tracking-[-0.02em] text-white">
              {builder.displayName}
            </p>
            <p className="text-[11px] text-white/40">
              {builder.role} · {builder.startupName}
            </p>
            <p className="mt-1 flex items-center gap-1 text-[10px] text-white/30">
              <MapPin className="h-2.5 w-2.5 text-tsl-blue" />
              {builder.city}, {builder.country}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[11px] font-medium text-black">
          <Plus className="h-3 w-3" />
          Follow
        </div>
      </div>

      <div className="mt-8 grid grid-cols-3 gap-6">
        {PROFILE_STATS.map((stat) => (
          <div key={stat.label}>
            <p className="font-display text-2xl font-semibold tracking-tight text-white">
              {stat.value}
            </p>
            <p className="mt-0.5 text-[9px] uppercase tracking-[0.16em] text-white/35">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-center gap-6 text-[11px]">
        {PROFILE_TABS.map((tab, index) => (
          <span
            key={tab}
            className={
              index === 0
                ? "font-medium text-tsl-blue"
                : "text-white/35"
            }
          >
            {tab}
          </span>
        ))}
        <span className="ml-auto flex items-center gap-1 text-[10px] text-white/30">
          View public profile
          <ArrowUpRight className="h-2.5 w-2.5" />
        </span>
      </div>

      <div className="mt-5 space-y-5">
        {PROFILE_TIMELINE.map((entry) => (
          <div key={entry.title} className="flex gap-3">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-tsl-blue/70" />
            <div className="min-w-0">
              <p className="text-[12px] font-medium text-white/75">
                {entry.title}
              </p>
              <p className="mt-0.5 text-[10px] text-white/35">
                {entry.note}
              </p>
            </div>
            <span className="ml-auto shrink-0 text-[9px] text-white/25">
              {entry.time}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
