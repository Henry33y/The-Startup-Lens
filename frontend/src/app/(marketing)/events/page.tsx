import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { fetchPublicEvents } from "@/lib/api/public";
import EventsDirectory, { type EventItem } from "@/components/events/EventsDirectory";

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

const EVENTS: EventItem[] = [
  {
    id: "e1",
    title: "Lagos Early Builders Pitch & Product Jam",
    date: "OCT 24, 2026",
    time: "17:00 WAT",
    location: "Victoria Island, Lagos",
    country: "Nigeria",
    type: "In-Person",
    category: "Demo Day",
    description:
      "10 early-stage builders demoing live software and hardware MVPs before peer engineers and angel syndicates.",
    flyerUrl:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=1200",
    registrationUrl: "https://lu.ma",
    registrationPlatform: "Luma",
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
    category: "Workshop",
    description:
      "Deep-dive session on supply chains, solar distribution, and offline-first hardware engineering in West Africa.",
    flyerUrl:
      "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=1200",
    registrationUrl: "https://www.eventbrite.com",
    registrationPlatform: "Eventbrite",
  },
  {
    id: "e3",
    title: "Build in Public: Pan-African Virtual Showcase",
    date: "NOV 14, 2026",
    time: "18:00 CAT",
    location: "Online / Live Stream",
    country: "Pan-African",
    type: "Virtual",
    category: "Live Showcase",
    description:
      "Founders across Nairobi, Kigali, and Dakar share live metrics, pivots, and raw product demos.",
    flyerUrl:
      "https://images.unsplash.com/photo-1591115765373-5207764f72e7?auto=format&fit=crop&q=80&w=1200",
    registrationUrl: "https://lu.ma",
    registrationPlatform: "Luma",
  },
  {
    id: "e4",
    title: "Nairobi HealthTech & AI Diagnostics Forum",
    date: "DEC 02, 2026",
    time: "14:00 EAT",
    location: "Kilimani, Nairobi",
    country: "Kenya",
    type: "In-Person",
    category: "Summit",
    description:
      "Connecting clinical AI researchers with rural healthcare distribution partners and seed investors.",
    flyerUrl:
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80&w=1200",
    registrationUrl: "https://www.eventbrite.com",
    registrationPlatform: "Eventbrite",
  },
  {
    id: "e5",
    title: "Ghana AI & Offline-First Build Weekend",
    date: "DEC 12, 2026",
    time: "09:00 GMT",
    location: "East Legon, Accra",
    country: "Ghana",
    type: "In-Person",
    category: "Hackathon",
    description:
      "48-hour builder sprint focused on local-language AI tools, USSD commerce, and offline-first mobile apps.",
    flyerUrl:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=1200",
    registrationUrl: "https://devpost.com",
    registrationPlatform: "Devpost",
  },
  {
    id: "e6",
    title: "Kigali Founders & Operators Coffee Meetup",
    date: "DEC 19, 2026",
    time: "10:00 CAT",
    location: "Norrsken House, Kigali",
    country: "Rwanda",
    type: "In-Person",
    category: "Meetup",
    description:
      "Casual Saturday morning meetup for early-stage builders, designers, and engineers to swap notes and find collaborators.",
    flyerUrl:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1200",
    registrationUrl: "https://www.meetup.com",
    registrationPlatform: "Meetup",
  },
];

export default async function EventsPage() {
  const events = await fetchPublicEvents(EVENTS);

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
            className="inline-flex items-center gap-2 min-h-11 rounded-full bg-tsl-blue px-7 py-3.5 font-display text-xs font-bold uppercase tracking-widest text-tsl-black transition-opacity hover:opacity-90"
          >
            <span>List or Partner With Us</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
