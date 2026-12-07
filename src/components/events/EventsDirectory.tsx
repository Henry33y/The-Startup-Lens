"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Calendar, MapPin, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface EventItem {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  country: string;
  type: "In-Person" | "Virtual";
  description: string;
  tag: string;
  flyerUrl: string;
  featured?: boolean;
}

const FILTERS = ["All", "In-Person", "Virtual"] as const;

export default function EventsDirectory({ events }: { events: EventItem[] }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");

  const filteredEvents =
    filter === "All" ? events : events.filter((event) => event.type === filter);

  const featuredEvent =
    filter === "All" ? filteredEvents.find((e) => e.featured) : undefined;
  const gridEvents = featuredEvent
    ? filteredEvents.filter((e) => e.id !== featuredEvent.id)
    : filteredEvents;

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-tsl-surface-border pb-6">
          <div className="flex flex-wrap items-center gap-2">
            {FILTERS.map((item) => {
              const active = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={cn(
                    "rounded-full px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors",
                    active
                      ? "bg-tsl-blue text-white font-bold"
                      : "border border-tsl-surface-border bg-tsl-surface text-tsl-grey hover:border-tsl-blue hover:text-tsl-white"
                  )}
                >
                  {item}
                </button>
              );
            })}
          </div>

          <span className="rounded-full border border-tsl-surface-border bg-tsl-surface-elevated px-3.5 py-1.5 font-mono text-xs uppercase tracking-widest text-tsl-blue">
            {filteredEvents.length} {filteredEvents.length === 1 ? "event" : "events"}
          </span>
        </div>

        {featuredEvent && (
          <article className="group mt-10 grid overflow-hidden rounded-[28px] border border-tsl-surface-border bg-tsl-surface-elevated transition-all duration-300 hover:border-tsl-blue hover:bg-tsl-surface hover:shadow-xl lg:grid-cols-12">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-tsl-surface lg:col-span-5 lg:aspect-auto lg:min-h-[340px]">
              <Image
                src={featuredEvent.flyerUrl}
                alt={`${featuredEvent.title} flyer`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute left-4 top-4 rounded-full bg-tsl-blue px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-white">
                Featured &middot; {featuredEvent.tag}
              </span>
            </div>

            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-tsl-blue">
                  Next Up &middot; {featuredEvent.type}
                </span>
                <h2 className="mt-3 font-display text-2xl font-bold uppercase tracking-tight text-tsl-white transition-colors group-hover:text-tsl-blue sm:text-4xl">
                  {featuredEvent.title}
                </h2>
                <p className="mt-4 font-inter text-base leading-relaxed text-tsl-white-soft">
                  {featuredEvent.description}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-tsl-surface-border pt-6">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-tsl-grey">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-tsl-blue" />
                    {featuredEvent.date} &middot; {featuredEvent.time}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-tsl-blue" />
                    {featuredEvent.location}
                  </span>
                </div>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-tsl-blue px-5 py-2.5 font-display text-xs font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-90"
                >
                  <span>RSVP / Partner</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </article>
        )}

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {gridEvents.map((event) => (
            <article
              key={event.id}
              className="group flex flex-col overflow-hidden rounded-[24px] border border-tsl-surface-border bg-tsl-surface-elevated transition-all duration-300 hover:border-tsl-blue hover:bg-tsl-surface hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-tsl-surface">
                <Image
                  src={event.flyerUrl}
                  alt={`${event.title} flyer`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-tsl-blue px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-white">
                  {event.tag}
                </span>
                <span className="absolute right-3.5 top-3.5 rounded-full bg-black/75 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur-sm">
                  {event.type}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-display text-xl font-bold uppercase tracking-tight text-tsl-white transition-colors group-hover:text-tsl-blue">
                    {event.title}
                  </h3>
                  <p className="mt-2.5 line-clamp-3 font-inter text-sm leading-relaxed text-tsl-white-soft">
                    {event.description}
                  </p>
                </div>

                <div className="mt-6 space-y-3 border-t border-tsl-surface-border pt-4">
                  <div className="flex flex-col gap-1.5 font-mono text-xs text-tsl-grey">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-tsl-blue" />
                      {event.date} &middot; {event.time}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-tsl-blue" />
                      {event.location}
                    </span>
                  </div>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 pt-1 font-mono text-xs font-bold uppercase tracking-wider text-tsl-blue hover:underline"
                  >
                    <span>RSVP or partner</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
