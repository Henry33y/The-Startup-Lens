import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { fetchPublicEvents, fetchPublicSiteContent } from "@/lib/api/public";
import { resolveContent, SECTION_DEFAULTS } from "@/lib/content/siteContent";
import EventsDirectory from "@/components/events/EventsDirectory";

export const metadata: Metadata = {
  alternates: { canonical: "/events" },
  title: "Events | The Startup Lens",
  description:
    "Upcoming startup, tech and business events we are tracking and covering, starting in Accra.",
  openGraph: {
    title: "Events | The Startup Lens",
    description:
      "Startup and business gatherings worth showing up for.",
    url: "/events",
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
    title: "Events | The Startup Lens",
    description: "Events worth showing up for, starting in Accra.",
    images: ["/logos/TheStartUPLens-Logo-white.png"],
  },
};

export default async function EventsPage() {
  const [events, siteContent] = await Promise.all([fetchPublicEvents(), fetchPublicSiteContent()]);
  const content = resolveContent(SECTION_DEFAULTS["events.page"], siteContent["events.page"]);

  return (
    <main className="lens-theme-dark min-h-screen bg-tsl-black text-tsl-white">
      <section className="lens-panel-light relative overflow-hidden pb-14 pt-32 sm:pb-20 sm:pt-40">
        <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
          <div className="max-w-3xl">
            <span className="lens-eyebrow">
              {content.eyebrow}
            </span>
            <h1 className="mt-5 font-inter text-[clamp(2.4rem,5.5vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-tsl-white">
              {content.headlineLead} <span className="lens-serif">{content.headlineHighlight}</span>
            </h1>
            <p className="mt-5 max-w-xl font-inter text-base leading-relaxed text-tsl-white-soft/80 sm:text-lg">
              {content.description}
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
            <h2 className="font-display text-2xl font-bold tracking-tight text-tsl-white sm:text-3xl">
              Hosting an ecosystem event?
            </h2>
            <p className="mt-2 font-inter text-sm text-tsl-white-soft">
              Submit your event to be listed, or partner with TSL for event media and highlight films.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 min-h-11 rounded-full bg-tsl-blue px-7 py-3.5 font-display text-xs font-bold tracking-[0.01em] text-tsl-black transition-opacity hover:opacity-90"
          >
            <span>List or partner with us</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
