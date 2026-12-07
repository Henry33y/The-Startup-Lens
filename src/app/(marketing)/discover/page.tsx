import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Camera,
  Film,
  Handshake,
  Megaphone,
  Newspaper,
  Compass,
  CheckCircle2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Services & Media Partnerships | The Startup Lens",
  description:
    "Documentary filmmaking, video production, event media, and strategic media partnerships for African founders, organisations, and brands.",
  openGraph: {
    title: "Services & Media Partnerships | The Startup Lens",
    description:
      "The Startup Lens helps businesses, organisations, and innovators tell their stories through documentary filmmaking, content creation, and media coverage.",
    url: "https://thestartuplens.com/discover",
    siteName: "The Startup Lens",
    images: [
      {
        url: "/logos/TheStartUPLens-Logo-white.png",
        width: 1200,
        height: 630,
        alt: "The Startup Lens — Services",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Services & Media Partnerships | The Startup Lens",
    description:
      "Documentary storytelling, video production, event media, and media partnerships.",
    images: ["/logos/TheStartUPLens-Logo-white.png"],
  },
};

const CORE_SERVICES = [
  {
    number: "01",
    title: "Documentary & Founder Storytelling",
    description:
      "Compelling origin stories, founder interviews, and documentary films that capture the people behind the product.",
    icon: Film,
    deliverables: [
      "Founder & executive interviews",
      "Company origin & startup documentaries",
      "Product & innovation stories",
      "Brand documentaries",
    ],
  },
  {
    number: "02",
    title: "Video Production & Content Creation",
    description:
      "High-craft visual content engineered to help organisations communicate value and connect with their audience.",
    icon: Camera,
    deliverables: [
      "Promotional & brand videos",
      "Interview & documentary production",
      "Behind-the-scenes & social video",
      "Short-form editing & repurposing",
    ],
  },
  {
    number: "03",
    title: "Event Media & Documentation",
    description:
      "End-to-end event capture that turns live conversations and summits into lasting media assets.",
    icon: Megaphone,
    deliverables: [
      "Event photography & videography",
      "Speaker & participant interviews",
      "Event highlight & recap films",
      "Real-time social media coverage",
    ],
  },
  {
    number: "04",
    title: "Media Partnerships & Campaigns",
    description:
      "Strategic collaborations with brands, hubs, and initiatives to amplify meaningful work across our channels.",
    icon: Handshake,
    deliverables: [
      "Media partnerships for events",
      "Sponsored storytelling series",
      "Campaign documentation",
      "Media distribution partnerships",
    ],
  },
];

const SUPPORTING_CAPABILITIES = [
  {
    title: "Digital & Editorial Storytelling",
    description:
      "Written features, founder profiles, industry insights, and multi-channel content campaigns.",
    icon: Newspaper,
  },
  {
    title: "Ecosystem & Innovation Coverage",
    description:
      "Hackathon, accelerator, research, and innovation-hub documentation across African tech communities.",
    icon: Compass,
  },
];

const CLIENT_TYPES = [
  { who: "Startups & Founders", focus: "Founder stories, product videos, brand storytelling" },
  { who: "Corporates & Businesses", focus: "Brand documentaries, campaigns, video production" },
  { who: "Event Organisers", focus: "Event media, speaker interviews, highlight films" },
  { who: "NGOs & Development Orgs", focus: "Impact storytelling & project documentation" },
  { who: "Accelerators & Incubators", focus: "Cohort features & programme documentation" },
  { who: "Universities & Hubs", focus: "Research stories & innovation coverage" },
  { who: "Brands & Sponsors", focus: "Sponsored content & media partnerships" },
];

export default function ServicesPage() {
  return (
    <main className="lens-theme-dark min-h-screen bg-tsl-black text-tsl-white">
      {/* Dark Masthead */}
      <section className="relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40">
        <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-tsl-blue">
              <span className="h-1.5 w-1.5 rounded-full bg-tsl-blue" />
              TSL Studio &amp; Services
            </div>
            <h1 className="mt-5 font-inter text-[clamp(2.4rem,5.5vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-tsl-white">
              Stories that build{" "}
              <span className="text-tsl-blue">visibility and trust.</span>
            </h1>
            <p className="mt-6 max-w-2xl font-inter text-base leading-relaxed text-tsl-white-soft/80 sm:text-lg">
              The Startup Lens helps businesses, organisations, and innovators
              turn ideas, people, and products into documentary-grade stories
              that connect.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-tsl-blue px-7 py-3.5 font-display text-xs font-bold uppercase tracking-widest text-tsl-black transition-colors hover:bg-tsl-white"
              >
                <span>Start a project</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/stories"
                className="inline-flex items-center gap-2 rounded-full border border-tsl-dark-grey px-6 py-3.5 font-display text-xs font-bold uppercase tracking-widest text-tsl-white transition-colors hover:border-tsl-blue hover:text-tsl-blue"
              >
                <span>See our editorial work</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Light Core Services Grid */}
      <section className="lens-section-light py-20 sm:py-28">
        <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-tsl-blue">
              What we offer
            </p>
            <h2 className="mt-3 font-inter text-3xl font-semibold tracking-[-0.04em] text-tsl-white sm:text-4xl">
              Four core media &amp; storytelling services.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {CORE_SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.number}
                  className="group flex flex-col justify-between rounded-[24px] border border-tsl-surface-border bg-tsl-surface-elevated p-7 transition-all duration-300 hover:border-tsl-blue hover:bg-tsl-surface hover:shadow-lg sm:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-tsl-blue/10 text-tsl-blue">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-xs font-bold tracking-widest text-tsl-grey">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-xl font-bold uppercase tracking-tight text-tsl-white group-hover:text-tsl-blue sm:text-2xl">
                      {service.title}
                    </h3>
                    <p className="mt-3 font-inter text-sm leading-relaxed text-tsl-white-soft">
                      {service.description}
                    </p>

                    <ul className="mt-6 space-y-2 border-t border-tsl-surface-border pt-5">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 font-inter text-sm text-tsl-white-soft"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-tsl-blue" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-2">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-tsl-blue hover:underline"
                    >
                      <span>Inquire about this service</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Supporting Capabilities */}
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {SUPPORTING_CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  className="flex items-start gap-4 rounded-2xl border border-tsl-surface-border bg-tsl-surface p-6"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-tsl-blue/10 text-tsl-blue">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h4 className="font-display text-base font-bold uppercase tracking-tight text-tsl-white">
                      {cap.title}
                    </h4>
                    <p className="mt-1.5 font-inter text-sm leading-relaxed text-tsl-grey">
                      {cap.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Signature Blue Platform vs Commercial Distinction */}
      <section className="lens-section-blue py-20 sm:py-24">
        <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-tsl-grey">
              Editorial Integrity
            </p>
            <h2 className="mt-3 font-inter text-3xl font-semibold tracking-[-0.04em] text-tsl-white sm:text-4xl">
              Two sides, one clear boundary.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-white/20 bg-white/10 p-7 backdrop-blur-sm">
              <p className="font-mono text-xs uppercase tracking-widest text-tsl-grey">
                01 // Editorial Platform
              </p>
              <h3 className="mt-3 font-display text-xl font-bold uppercase text-tsl-white">
                The Startup Lens Media
              </h3>
              <p className="mt-3 font-inter text-sm leading-relaxed text-tsl-white-soft">
                Independent interviews, builder profiles, and original stories
                documenting African innovators &mdash; never paid placements.
              </p>
            </div>

            <div className="rounded-2xl border border-white/20 bg-white/10 p-7 backdrop-blur-sm">
              <p className="font-mono text-xs uppercase tracking-widest text-tsl-grey">
                02 // Commercial Studio
              </p>
              <h3 className="mt-3 font-display text-xl font-bold uppercase text-tsl-white">
                Creative &amp; Media Partner
              </h3>
              <p className="mt-3 font-inter text-sm leading-relaxed text-tsl-white-soft">
                Dedicated documentary production, event coverage, and branded
                campaigns commissioned by organisations &mdash; always clearly
                labelled.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Light Who We Work With */}
      <section className="lens-section-light py-20 sm:py-24">
        <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-tsl-blue">
                Who we work with
              </p>
              <h2 className="mt-3 font-inter text-3xl font-semibold tracking-[-0.04em] text-tsl-white sm:text-4xl">
                Built for teams with a story to tell.
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-tsl-blue hover:underline"
            >
              <span>Book a discovery call</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CLIENT_TYPES.map((client) => (
              <div
                key={client.who}
                className="rounded-2xl border border-tsl-surface-border bg-tsl-surface-elevated p-5 transition-colors hover:border-tsl-blue"
              >
                <h3 className="font-display text-sm font-bold uppercase tracking-tight text-tsl-white">
                  {client.who}
                </h3>
                <p className="mt-2 font-inter text-xs leading-relaxed text-tsl-grey">
                  {client.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
