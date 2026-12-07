import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import EventsDirectory, { type EventItem } from "@/components/events/EventsDirectory";

export const metadata: Metadata = {
  title: "Events & Hubs | The Startup Lens",
  description:
    "Discover early-stage demo days, founder meetups, and ecosystem gatherings across Lagos, Nairobi, Cape Town, Accra, Kigali, and Dakar.",
  openGraph: {
    title: "Events & Hubs | The Startup Lens",
    description:
      "Discover early-stage demo days and ecosystem gatherings across Africa.",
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
    description: "Discover African tech demo days and founder meetups.",
    images: ["/logos/TheStartUPLens-Logo-white.png"],
  },
};

const EVENTS: EventItem[] = [
  {
    id: "e1",
    title: "Lagos Early Builders Pitch & Product Jam",
    date: "OCT 24, 2026",
    time: "17:00 WAT",
    location: "Victoria Island, Lagos",
    country: "Nigeria",
    type: "In-Person",
    description:
      "10 early-stage builders demoing live software and hardware MVPs before peer engineers and angel syndicates.",
    tag: "DEMO DAY",
    flyerUrl:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=1200",
    featured: true,
  },
  {
    id: "e2",
    title: "Accra Hardware & CleanTech Roundtable",
    date: "NOV 05, 2026",
    time: "15:00 GMT",
    location: "Impact Hub, Accra",
    country: "Ghana",
    type: "In-Person",
    description:
      "Deep-dive session on supply chains, solar distribution, and offline-first hardware engineering in West Africa.",
    tag: "WORKSHOP",
    flyerUrl:
      "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=1200",
  },
  {
    id: "e3",
    title: "Build in Public: Pan-African Virtual Showcase",
    date: "NOV 14, 2026",
    time: "18:00 CAT",
    location: "Online / Live Stream",
    country: "Pan-African",
    type: "Virtual",
    description:
      "Founders across Nairobi, Kigali, and Dakar share live metrics, pivots, and raw product demos.",
    tag: "LIVE SHOWCASE",
    flyerUrl:
      "https://images.unsplash.com/photo-1591115765373-5207764f72e7?auto=format&fit=crop&q=80&w=1200",
  },
  {
    id: "e4",
    title: "Nairobi HealthTech & AI Diagnostics Forum",
    date: "DEC 02, 2026",
    time: "14:00 EAT",
    location: "Kilimani, Nairobi",
    country: "Kenya",
    type: "In-Person",
    description:
      "Connecting clinical AI researchers with rural healthcare distribution partners and seed investors.",
    tag: "SUMMIT",
    flyerUrl:
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80&w=1200",
  },
];

export default function EventsPage() {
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
              Demo days, workshops, and ecosystem conversations where Africa&apos;s
              early-stage builders meet in person and online.
            </p>
          </div>
        </div>
      </section>

      <div className="lens-section-light">
        <EventsDirectory events={EVENTS} />
      </div>

      <section className="lens-section-blue py-16 sm:py-20">
        <div className="mx-auto flex w-full max-w-container flex-col items-start justify-between gap-6 px-6 sm:px-10 md:flex-row md:items-center lg:px-16 xl:px-20">
          <div>
            <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-tsl-white sm:text-3xl">
              Hosting an ecosystem event?
            </h2>
            <p className="mt-2 font-inter text-sm text-tsl-white-soft">
              Partner with TSL for event media, speaker interviews, and highlight films.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-display text-xs font-bold uppercase tracking-widest text-[#0284C7] transition-opacity hover:opacity-90"
          >
            <span>Partner with us</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
