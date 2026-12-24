import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { fetchPublicEvents } from "@/lib/api/public";
import EventsDirectory from "@/components/events/EventsDirectory";

export const metadata: Metadata = {
  title: "Events & Hubs | The Startup Lens",
  description:
    "Discover and register for early-stage demo days, hackathons, workshops, and founder meetups across Accra, Lagos, Nairobi, Kigali, and Dakar.",
  openGraph: {
    title: "Events & Hubs | The Startup Lens",
    description:
      "Discover and register for early-stage demo days, hackathons, and ecosystem gatherings across Africa.",
    url: "https://thestartuplens.com/events",
    siteName: "The Startup Lens",
    images: [
      {
        url: "/logos/TheStartUPLens-Logo-white.png",
        width: 1200,
        height: 630,
        alt: "The Startup Lens — Events",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Events & Hubs | The Startup Lens",
    description: "Discover and register for African tech events and founder meetups.",
    images: ["/logos/TheStartUPLens-Logo-white.png"],
  },
};

export default async function EventsPage() {
  const events = await fetchPublicEvents();

  return (
    <main className="lens-theme-dark min-h-screen bg-tsl-black text-tsl-white">
      <section className="pb-16 pt-32 sm:pb-24 sm:pt-40">
        <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-tsl-blue">
              <span className="h-1.5 w-1.5 rounded-full bg-tsl-blue" />
              Ecosystem Gatherings
            </div>
            <h1 className="mt-5 font-inter text-[clamp(2.4rem,5.5vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-tsl-white">
              Events &amp; <span className="text-tsl-blue">Founder Hubs.</span>
            </h1>
            <p className="mt-5 max-w-xl font-inter text-base leading-relaxed text-tsl-white-soft/80 sm:text-lg">
              Browse upcoming demo days, hackathons, workshops, and meetups —
              and register directly on each event&apos;s platform.
            </p>
          </div>
        </div>
      </section>

      <div className="lens-section-light">
        <EventsDirectory events={events} />
      </div>

      <section className="lens-section-blue py-16 sm:py-20">
        <div className="mx-auto flex w-full max-w-container flex-col items-start justify-between gap-6 px-6 sm:px-10 md:flex-row md:items-center lg:px-16 xl:px-20">
          <div>
            <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-tsl-white sm:text-3xl">
              Hosting an ecosystem event?
            </h2>
            <p className="mt-2 font-inter text-sm text-tsl-white-soft">
              Submit your event to be listed, or partner with TSL for event media and highlight films.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-display text-xs font-bold uppercase tracking-widest text-[#0284C7] transition-opacity hover:opacity-90"
          >
            <span>List or Partner With Us</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
