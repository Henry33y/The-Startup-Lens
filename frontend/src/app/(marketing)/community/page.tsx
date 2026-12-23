import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
  Radio,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Join the Community | The Startup Lens",
  description:
    "Join The Startup Lens WhatsApp Community to connect with African founders and builders, or follow our WhatsApp Channel for new episodes and events.",
  openGraph: {
    title: "Join the Community | The Startup Lens",
    description:
      "Join The Startup Lens WhatsApp Community and Channel for builders across Africa.",
    url: "https://thestartuplens.com/community",
    siteName: "The Startup Lens",
    images: [
      {
        url: "/logos/TheStartUPLens-Logo-white.png",
        width: 1200,
        height: 630,
        alt: "The Startup Lens — Community",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Join the Community | The Startup Lens",
    description:
      "Join The Startup Lens WhatsApp Community and Channel.",
    images: ["/logos/TheStartUPLens-Logo-white.png"],
  },
};

const WHATSAPP_COMMUNITY_URL =
  process.env.NEXT_PUBLIC_WHATSAPP_COMMUNITY_URL || "https://chat.whatsapp.com";

const WHATSAPP_CHANNEL_URL =
  process.env.NEXT_PUBLIC_WHATSAPP_CHANNEL_URL || "https://whatsapp.com/channel";

export default function CommunityPage() {
  return (
    <main className="lens-theme-dark min-h-screen bg-tsl-black text-tsl-white">
      {/* Dark Masthead */}
      <section className="pb-16 pt-32 sm:pb-24 sm:pt-40">
        <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-tsl-blue">
              <span className="h-1.5 w-1.5 rounded-full bg-tsl-blue" />
              TSL Community
            </div>
            <h1 className="mt-5 font-inter text-[clamp(2.4rem,5.5vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-tsl-white">
              Where Africa&apos;s unseen builders{" "}
              <span className="text-tsl-blue">connect.</span>
            </h1>
            <p className="mt-5 max-w-2xl font-inter text-base leading-relaxed text-tsl-white-soft/80 sm:text-lg">
              Join our WhatsApp Community to meet fellow founders and operators,
              or follow our WhatsApp Channel for new episodes, events, and
              ecosystem drops.
            </p>
          </div>
        </div>
      </section>

      {/* Light Cards: WhatsApp Community + WhatsApp Channel */}
      <section className="lens-section-light py-20 sm:py-24">
        <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
          <div className="grid gap-8 md:grid-cols-2">
            {/* WhatsApp Community */}
            <div className="group flex flex-col justify-between rounded-[28px] border border-tsl-surface-border bg-tsl-surface-elevated p-7 transition-all duration-300 hover:border-tsl-blue hover:shadow-[0_16px_40px_-18px_rgba(0,212,255,0.35)] sm:p-9">
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-tsl-blue/10 text-tsl-blue">
                    <MessageCircle className="h-6 w-6" />
                  </span>
                  <span className="rounded-full bg-tsl-blue/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-tsl-blue">
                    Interactive Group
                  </span>
                </div>

                <h2 className="mt-6 font-display text-2xl font-bold uppercase tracking-tight text-tsl-white group-hover:text-tsl-blue sm:text-3xl">
                  WhatsApp Community
                </h2>
                <p className="mt-3 font-inter text-sm leading-relaxed text-tsl-white-soft sm:text-base">
                  A curated space for African founders, engineers, designers,
                  and operators to share progress, ask for feedback, and
                  collaborate.
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-tsl-surface-border pt-5">
                  {[
                    "Share what you're building & get peer feedback",
                    "Connect with builders across Accra, Lagos, Nairobi & more",
                    "Early access to pitch jams, meetups & demo days",
                  ].map((item) => (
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

              <div className="mt-8">
                <a
                  href={WHATSAPP_COMMUNITY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-tsl-blue px-6 py-3.5 font-display text-xs font-bold uppercase tracking-widest text-tsl-black transition-opacity hover:opacity-90"
                >
                  <span>Join WhatsApp Community</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* WhatsApp Channel */}
            <div className="group flex flex-col justify-between rounded-[28px] border border-tsl-surface-border bg-tsl-surface-elevated p-7 transition-all duration-300 hover:border-tsl-blue hover:shadow-[0_16px_40px_-18px_rgba(0,212,255,0.35)] sm:p-9">
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-tsl-blue/10 text-tsl-blue">
                    <Radio className="h-6 w-6" />
                  </span>
                  <span className="rounded-full bg-tsl-blue/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-tsl-blue">
                    Broadcasts
                  </span>
                </div>

                <h2 className="mt-6 font-display text-2xl font-bold uppercase tracking-tight text-tsl-white group-hover:text-tsl-blue sm:text-3xl">
                  WhatsApp Channel
                </h2>
                <p className="mt-3 font-inter text-sm leading-relaxed text-tsl-white-soft sm:text-base">
                  Prefer quiet updates without group chat? Follow our official
                  WhatsApp Channel for direct dispatches and new episode alerts.
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-tsl-surface-border pt-5">
                  {[
                    "Instant alerts when new YouTube episodes drop",
                    "Weekly founder stories & startup spotlights",
                    "Zero clutter — only key announcements & opportunities",
                  ].map((item) => (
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

              <div className="mt-8">
                <a
                  href={WHATSAPP_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-tsl-blue bg-transparent px-6 py-3.5 font-display text-xs font-bold uppercase tracking-widest text-tsl-blue transition-colors hover:bg-tsl-blue hover:text-tsl-black"
                >
                  <span>Follow WhatsApp Channel</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Blue CTA */}
      <section className="lens-section-blue py-16 sm:py-20">
        <div className="mx-auto flex w-full max-w-container flex-col items-start justify-between gap-6 px-6 sm:px-10 md:flex-row md:items-center lg:px-16 xl:px-20">
          <div>
            <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-tsl-white sm:text-3xl">
              Want to put your startup on the Lens?
            </h2>
            <p className="mt-2 font-inter text-sm text-tsl-white-soft">
              Create your builder profile to post build logs, connect with
              peers, and get discovered.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 min-h-11 rounded-full bg-tsl-blue px-7 py-3.5 font-display text-xs font-bold uppercase tracking-widest text-tsl-black transition-opacity hover:opacity-90"
            >
              <span>Create Builder Profile</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/submit"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3.5 font-display text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-white/10"
            >
              <span>Pitch a Story</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
