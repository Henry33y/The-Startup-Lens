"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  ArrowUpRight,
  Bell,
  BookOpen,
  Clock,
  Compass,
  Mic,
  Rocket,
  Search,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import { DEMO_BUILDERS } from "@/data/demo/builders";
import { DEMO_STARTUPS } from "@/data/demo/startups";
import { DEMO_STORIES } from "@/data/demo/stories";
import { DEMO_FOUNDER_DROPS } from "@/data/demo/founder-drops";
import CommandPalette from "@/components/landing/hero/command/components/CommandPalette";
import { useCommandPalette } from "@/components/landing/hero/command/state/useCommandPalette";

const SIDEBAR_ITEMS = [
  { label: "Discover", icon: Compass, active: true },
  { label: "Stories", icon: BookOpen, active: false },
  { label: "Builders", icon: Users, active: false },
  { label: "Startups", icon: Rocket, active: false },
  { label: "Drops", icon: Mic, active: false },
];

const TODAY_SIGNALS = [
  "KubeSolar shipped v0.4",
  "Teranga Ledger opens pilot",
  "OmniHealth AI adds 3 clinics",
];

const WEEKLY_BUILD_LOG_BARS = [35, 55, 40, 70, 52, 85, 64];

const FLOATING_BADGE_DELAY = "-2.5s";

export default function HeroProductFrame() {
  const frameRef = useRef<HTMLDivElement>(null);
  const palette = useCommandPalette(frameRef);
  const story = DEMO_STORIES[0];
  const builder = DEMO_BUILDERS[0];
  const startups = DEMO_STARTUPS.slice(0, 2);
  const drop = DEMO_FOUNDER_DROPS[0];
  const radarBuilders = DEMO_BUILDERS.slice(1, 4);

  return (
    <div
      ref={frameRef}
      className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8"
    >
      <div className="relative rounded-[28px] border border-white/10 bg-white/[0.03] p-1.5">
        <div className="relative overflow-hidden rounded-[22px] border border-white/5 bg-[#070707]">
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="lens-scan h-full w-full">
              <div className="h-full w-px bg-tsl-blue/25" />
            </div>
          </div>

          <div className="flex items-center justify-between border-b border-white/5 px-4 py-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
            </div>
            <div className="hidden rounded-full border border-white/5 bg-white/[0.03] px-3 py-1 text-[10px] text-white/35 sm:block">
              thestartuplens.com/discover
            </div>
            <div className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-tsl-blue">
              <span className="lens-blink h-1.5 w-1.5 rounded-full bg-tsl-blue" />
              Live
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[168px_1fr] xl:grid-cols-[168px_1fr_244px]">
            <aside className="hidden border-r border-white/5 p-4 md:block">
              <div className="text-[10px] uppercase tracking-[0.2em] text-white/25">
                Workspace
              </div>
              <div className="mt-3 space-y-1">
                {SIDEBAR_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-[12px] ${
                        item.active
                          ? "bg-white/[0.07] text-white"
                          : "text-white/40"
                      }`}
                    >
                      <Icon
                        className={`h-3.5 w-3.5 ${
                          item.active ? "text-tsl-blue" : ""
                        }`}
                      />
                      <span>{item.label}</span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 rounded-xl border border-white/5 bg-white/[0.02] p-3">
                <p className="text-[10px] uppercase tracking-[0.16em] text-white/30">
                  This week
                </p>
                <p className="mt-1.5 text-lg font-semibold tracking-tight text-white">
                  +38
                </p>
                <p className="text-[10px] text-white/35">new build logs</p>
                <div className="mt-3 flex items-end gap-1">
                  {WEEKLY_BUILD_LOG_BARS.map((height, index) => (
                    <span
                      key={index}
                      className="w-full rounded-sm bg-tsl-blue/40"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
              </div>
            </aside>

            <div className="min-w-0 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-white/30">
                    Discover
                  </p>
                  <h3 className="mt-1 font-inter text-lg font-semibold tracking-[-0.03em] text-white">
                    What&apos;s being built next
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={palette.open}
                    title="Search the Lens (Ctrl+K or Cmd+K)"
                    className="hidden h-8 items-center gap-2 rounded-full border border-white/[0.07] bg-white/[0.03] px-3 text-[11px] text-white/35 transition-colors hover:border-tsl-blue/40 hover:text-white/70 sm:flex"
                  >
                    <Search className="h-3 w-3" />
                    Search the Lens
                    <kbd className="rounded border border-white/10 px-1 text-[9px] text-white/40">
                      ⌘K
                    </kbd>
                  </button>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.07] bg-white/[0.03]">
                    <Bell className="h-3.5 w-3.5 text-white/45" />
                  </div>
                  <div className="relative h-8 w-8 overflow-hidden rounded-full border border-white/10">
                    <Image
                      src={builder.avatarUrl}
                      alt=""
                      fill
                      sizes="32px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-[1.5fr_1fr]">
                <div className="flex flex-col overflow-hidden rounded-2xl border border-white/[0.07]">
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={story.coverImageUrl}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, 420px"
                      className="object-cover"
                    />
                    <span className="absolute left-3 top-3 rounded-full border border-tsl-blue/30 bg-[#070707] px-2 py-0.5 text-[9px] uppercase tracking-[0.16em] text-tsl-blue">
                      Featured story
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-2 p-4">
                    <p className="line-clamp-2 font-inter text-sm font-semibold leading-snug text-white sm:text-base">
                      {story.title}
                    </p>
                    <span className="flex items-center gap-1 text-[9px] uppercase tracking-[0.16em] text-white/40">
                      <Clock className="h-2.5 w-2.5" />
                      {story.readingTime} min read
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] uppercase tracking-[0.16em] text-white/30">
                        On the radar
                      </span>
                      <TrendingUp className="h-3 w-3 text-tsl-blue" />
                    </div>
                    <div className="mt-3 space-y-2.5">
                      {startups.map((startup) => (
                        <div
                          key={startup.id}
                          className="flex items-center gap-2.5"
                        >
                          <div className="relative h-7 w-7 shrink-0 overflow-hidden rounded-lg border border-white/10">
                            <Image
                              src={startup.logoUrl || story.coverImageUrl}
                              alt=""
                              fill
                              sizes="28px"
                              className="object-cover"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-[11px] font-medium text-white/85">
                              {startup.name}
                            </p>
                            <p className="truncate text-[9px] text-white/35">
                              {startup.category} · {startup.city}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex-1 rounded-2xl border border-tsl-blue/20 bg-tsl-blue/[0.07] p-3.5">
                    <span className="text-[9px] uppercase tracking-[0.16em] text-tsl-blue">
                      Founder drop
                    </span>
                    <p className="mt-2 line-clamp-3 font-inter text-[11px] leading-relaxed text-white/70">
                      &ldquo;{drop.quote}&rdquo;
                    </p>
                    <p className="mt-2 text-[9px] text-white/30">
                      {drop.founderName} · {drop.duration}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="text-[9px] uppercase tracking-[0.16em] text-white/25">
                  Today
                </span>
                {TODAY_SIGNALS.map((signal) => (
                  <span
                    key={signal}
                    className="rounded-full border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 text-[9px] text-white/45"
                  >
                    {signal}
                  </span>
                ))}
              </div>
            </div>

            <aside className="hidden border-l border-white/5 p-4 xl:block">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.2em] text-white/25">
                  Builders to watch
                </span>
                <Sparkles className="h-3 w-3 text-tsl-blue" />
              </div>
              <div className="mt-3 space-y-3">
                {radarBuilders.map((radarBuilder) => (
                  <div
                    key={radarBuilder.id}
                    className="flex items-center gap-2.5"
                  >
                    <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full border border-white/10">
                      <Image
                        src={radarBuilder.avatarUrl}
                        alt=""
                        fill
                        sizes="32px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-[11px] font-medium text-white/80">
                        {radarBuilder.displayName}
                      </p>
                      <p className="truncate text-[9px] text-white/35">
                        {radarBuilder.role}
                      </p>
                    </div>
                    <span className="ml-auto rounded-full border border-white/[0.07] px-1.5 py-0.5 text-[8px] uppercase text-tsl-blue/80">
                      {radarBuilder.stage}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-xl border border-white/5 bg-white/[0.02] p-3">
                <p className="text-[10px] text-white/35">Builder signal</p>
                <p className="mt-1 font-display text-2xl font-semibold tracking-tight text-white">
                  1,420+
                </p>
                <p className="text-[10px] text-white/35">on the radar</p>
                <div className="mt-3 flex items-center gap-1.5 text-[9px] text-tsl-blue">
                  <span className="h-1 w-1 rounded-full bg-tsl-blue" />
                  Live across 12 hubs
                </div>
              </div>

              <div className="mt-3 flex items-center justify-center gap-1.5 rounded-xl bg-white px-3 py-2.5 text-[10px] font-medium text-black">
                Create your profile
                <ArrowUpRight className="h-3 w-3" />
              </div>
            </aside>
          </div>

          <CommandPalette
            isOpen={palette.isOpen}
            query={palette.query}
            results={palette.results}
            activeIndex={palette.activeIndex}
            onQueryChange={palette.updateQuery}
            onClose={palette.close}
            onSelect={palette.selectResult}
            onHighlight={palette.setActiveIndex}
          />
        </div>
      </div>

      <div className="lens-float absolute -left-2 top-28 hidden rounded-2xl border border-white/10 bg-[#0C0C0C] px-3.5 py-3 lg:block">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-tsl-blue/15 text-tsl-blue">
            <Rocket className="h-3.5 w-3.5" />
          </span>
          <div>
            <p className="text-[10px] font-medium text-white/80">
              New build log
            </p>
            <p className="text-[9px] text-white/35">KubeSolar shipped v0.4</p>
          </div>
        </div>
      </div>

      <div
        className="lens-float absolute -right-2 bottom-28 hidden rounded-2xl border border-white/10 bg-[#0C0C0C] px-3.5 py-3 lg:block"
        style={{ animationDelay: FLOATING_BADGE_DELAY }}
      >
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-400/15 text-emerald-300">
            <TrendingUp className="h-3.5 w-3.5" />
          </span>
          <div>
            <p className="text-[10px] font-medium text-white/80">
              Signal up this week
            </p>
            <p className="text-[9px] text-white/35">+34% builder activity</p>
          </div>
        </div>
      </div>

      <p className="mt-5 text-center text-[10px] uppercase tracking-[0.22em] text-white/30">
        Press <span className="text-tsl-blue">⌘ K</span> to search the lens
      </p>
    </div>
  );
}
