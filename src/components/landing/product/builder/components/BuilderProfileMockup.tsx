import Image from "next/image";
import { ArrowUpRight, MapPin, Plus } from "lucide-react";
import {
  PROFILE_STATS,
  PROFILE_TIMELINE,
} from "@/components/landing/product/builder/data/profile-content";
import { DEMO_BUILDERS } from "@/data/demo/builders";
import { DEMO_STORIES } from "@/data/demo/stories";

export default function BuilderProfileMockup() {
  const builder = DEMO_BUILDERS[0];
  const coverImage = DEMO_STORIES[0].coverImageUrl;

  return (
    <div className="relative" aria-hidden="true">
      <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#090909]">
        <div className="relative h-36">
          <Image
            src={coverImage}
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 560px"
            className="object-cover opacity-70"
          />
          <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full border border-white/10 bg-[#090909] px-2.5 py-1 text-[9px] uppercase tracking-[0.16em] text-white/60">
            <MapPin className="h-2.5 w-2.5 text-tsl-blue" />
            {builder.city}
          </div>
        </div>

        <div className="relative px-5 pb-5">
          <div className="-mt-8 flex items-end justify-between gap-4">
            <div className="flex items-end gap-3">
              <div className="relative h-16 w-16 overflow-hidden rounded-2xl border-4 border-[#090909]">
                <Image
                  src={builder.avatarUrl}
                  alt=""
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div className="pb-1">
                <p className="font-inter text-base font-semibold tracking-[-0.02em] text-white">
                  {builder.displayName}
                </p>
                <p className="text-[10px] text-white/40">
                  {builder.role} · {builder.startupName}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[10px] font-medium text-black">
              <Plus className="h-3 w-3" />
              Follow
            </div>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2">
            {PROFILE_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-white/5 bg-white/[0.02] px-3 py-2"
              >
                <p className="font-display text-sm font-semibold text-white">
                  {stat.value}
                </p>
                <p className="text-[9px] text-white/35">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-4 border-b border-white/5 pb-2.5">
            <span className="border-b border-tsl-blue pb-2.5 text-[10px] font-medium text-tsl-blue">
              Build log
            </span>
            <span className="pb-2.5 text-[10px] text-white/35">Story</span>
            <span className="pb-2.5 text-[10px] text-white/35">Drops</span>
            <span className="ml-auto flex items-center gap-1 pb-2.5 text-[9px] text-white/30">
              View public profile
              <ArrowUpRight className="h-2.5 w-2.5" />
            </span>
          </div>

          <div className="mt-4 space-y-3">
            {PROFILE_TIMELINE.map((entry) => (
              <div key={entry.title} className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-tsl-blue/70" />
                <div className="min-w-0">
                  <p className="truncate text-[11px] font-medium text-white/75">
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
      </div>

      <div className="lens-float absolute -right-3 top-24 hidden rounded-2xl border border-white/10 bg-[#0C0C0C] px-3 py-2.5 sm:block">
        <p className="text-[9px] uppercase tracking-[0.16em] text-tsl-blue">
          New follower
        </p>
        <p className="mt-0.5 text-[10px] text-white/60">
          Teranga Ledger · Dakar
        </p>
      </div>
    </div>
  );
}
