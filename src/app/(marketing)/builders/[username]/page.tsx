import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Layers,
  MapPin,
  Quote,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Reveal from "@/components/shared/motion/Reveal";
import JourneyTimeline from "@/components/builders/detail/timeline/JourneyTimeline";
import { getBuilderProfile } from "@/components/builders/detail/model/builderProfile";

interface BuilderProfilePageProps {
  params: Promise<{ username: string }>;
}

export default async function BuilderProfilePage({
  params,
}: BuilderProfilePageProps) {
  const { username } = await params;
  const {
    builder,
    builderIndex,
    startup,
    journeys,
    founderDrop,
    relatedBuilders,
    joinedDate,
    stats,
  } = getBuilderProfile(username);

  return (
    <main className="lens-theme-dark min-h-screen bg-tsl-black text-tsl-white">
      <div className="mx-auto w-full max-w-container px-6 pb-24 pt-32 sm:px-10 sm:pb-32 sm:pt-40 lg:px-16 xl:px-20">
        <Reveal>
          <Link
            href="/builders"
            className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-tsl-grey transition-colors hover:text-tsl-blue"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to all builders
          </Link>
        </Reveal>

        <Reveal delay={0.06}>
          <header className="mt-10 border-b border-tsl-dark-grey/60 pb-10">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-end">
                <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-[28px] bg-tsl-surface sm:h-36 sm:w-36">
                  <Image
                    src={builder.avatarUrl}
                    alt={builder.displayName}
                    fill
                    priority
                    unoptimized
                    sizes="(max-width: 640px) 112px, 144px"
                    className="object-cover"
                  />
                </div>

                <div className="min-w-0">
                  <p className="flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-tsl-grey">
                    <span className="h-1.5 w-1.5 rounded-full bg-tsl-blue" />
                    Builder profile /{" "}
                    {String(builderIndex + 1).padStart(2, "0")}
                  </p>

                  <h1 className="mt-4 flex flex-wrap items-center gap-3 font-inter text-[clamp(2.4rem,6vw,5rem)] font-semibold leading-[0.94] tracking-[-0.05em] text-tsl-white">
                    {builder.displayName}
                    {builder.featured && (
                      <ShieldCheck
                        className="h-7 w-7 shrink-0 text-tsl-blue sm:h-9 sm:w-9"
                        aria-label="Verified builder"
                      />
                    )}
                  </h1>

                  <p className="mt-4 text-[11px] uppercase tracking-[0.16em] text-tsl-grey">
                    {builder.role} <span className="text-tsl-grey/40">/</span>{" "}
                    <span className="text-tsl-blue">{builder.startupName}</span>
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] uppercase tracking-[0.16em] text-tsl-grey">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="h-3 w-3 text-tsl-blue" />
                      {builder.city ? `${builder.city}, ` : ""}
                      {builder.country}
                    </span>
                    <span className="text-tsl-grey/40">/</span>
                    <span>Joined {joinedDate}</span>
                  </div>
                </div>
              </div>

              <Link
                href="/signup"
                className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-tsl-blue px-6 py-3.5 font-display text-[10px] font-bold uppercase tracking-[0.18em] text-tsl-black transition-colors duration-300 hover:bg-tsl-white"
              >
                Connect with builder
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </header>
        </Reveal>

        <Reveal delay={0.1}>
          <dl className="grid grid-cols-3 border-b border-tsl-dark-grey/60">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`py-7 ${
                  index === 0
                    ? "pr-4"
                    : "border-l border-tsl-dark-grey/60 px-4 sm:px-6"
                }`}
              >
                <dt className="text-[9px] uppercase tracking-[0.2em] text-tsl-grey">
                  {stat.label}
                </dt>
                <dd className="mt-2 font-inter text-2xl font-semibold tracking-[-0.04em] text-tsl-white sm:text-3xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-4">
            <Reveal>
              <div className="rounded-[28px] bg-[#0B0B0B] p-6 sm:p-8">
                <p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-tsl-blue">
                  <Sparkles className="h-3.5 w-3.5" />
                  Builder bio
                </p>

                <p className="mt-4 font-inter text-base leading-relaxed text-tsl-white-soft/80">
                  {builder.bio}
                </p>

                <div className="mt-6 border-t border-tsl-dark-grey/60 pt-5">
                  <p className="text-[9px] uppercase tracking-[0.2em] text-tsl-grey">
                    Core domains
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {builder.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-white/[0.04] px-2.5 py-1 text-[9px] uppercase tracking-[0.14em] text-tsl-white-soft"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            {startup && (
              <Reveal delay={0.04}>
                <div className="group rounded-[28px] bg-[#0B0B0B] p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-tsl-blue">
                      <Layers className="h-3.5 w-3.5" />
                      Primary venture
                    </p>
                    <span className="rounded-full bg-white/[0.04] px-2.5 py-1 text-[9px] uppercase tracking-[0.14em] text-tsl-grey">
                      {startup.category}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-2xl font-bold uppercase tracking-[-0.02em] text-tsl-white transition-colors duration-300 group-hover:text-tsl-blue">
                    {startup.name}
                  </h2>
                  <p className="mt-1.5 font-inter text-xs text-tsl-blue">
                    {startup.tagline}
                  </p>
                  <p className="mt-4 line-clamp-3 font-inter text-sm leading-relaxed text-tsl-white-soft/75">
                    {startup.description}
                  </p>

                  <Link
                    href={`/startups/${startup.slug}`}
                    className="mt-6 flex items-center justify-between gap-4 rounded-full bg-white/[0.04] px-4 py-2.5 text-[9px] uppercase tracking-[0.16em] text-tsl-white transition-colors duration-300 hover:bg-tsl-blue hover:text-tsl-black"
                  >
                    Explore {startup.name} profile
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </Reveal>
            )}

            {founderDrop && (
              <Reveal delay={0.08}>
                <div className="rounded-[28px] bg-[#0B0B0B] p-6 sm:p-8">
                  <p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-tsl-blue">
                    <Quote className="h-3.5 w-3.5" />
                    Founder drop / raw signal
                  </p>

                  <blockquote className="mt-4 border-l-2 border-tsl-blue pl-4 font-inter text-sm italic leading-relaxed text-tsl-white-soft/75">
                    &ldquo;{founderDrop.quote}&rdquo;
                  </blockquote>

                  <Link
                    href={`/founder-drops/${founderDrop.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-[9px] uppercase tracking-[0.16em] text-tsl-blue transition-colors hover:text-tsl-white"
                  >
                    Watch full lesson ({founderDrop.duration})
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </div>
              </Reveal>
            )}
          </div>

          <Reveal delay={0.06} className="lg:col-span-8">
            <div className="rounded-[28px] bg-[#0B0B0B] p-6 sm:p-8 lg:p-10">
              <div className="flex flex-col gap-3 border-b border-tsl-dark-grey/60 pb-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-tsl-grey">
                    Chronology
                  </p>
                  <h2 className="mt-2 font-inter text-2xl font-semibold tracking-[-0.04em] text-tsl-white sm:text-3xl">
                    Living build journey
                  </h2>
                </div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-tsl-grey">
                  {journeys.length} milestones
                </p>
              </div>

              <JourneyTimeline entries={journeys} />
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-14 border-t border-tsl-dark-grey/60 pt-10">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-tsl-grey">
                Keep scanning
              </p>
              <h2 className="mt-2 font-inter text-2xl font-semibold tracking-[-0.04em] text-tsl-white sm:text-3xl">
                More builders
              </h2>
            </div>
            <Link
              href="/builders"
              className="group inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-tsl-blue transition-colors hover:text-tsl-white"
            >
              View all
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {relatedBuilders.map((other) => (
              <Link
                key={other.id}
                href={`/builders/${other.username}`}
                className="group flex items-center gap-4 rounded-[22px] bg-[#0B0B0B] p-4 transition-transform duration-500 ease-out hover:-translate-y-1"
              >
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-tsl-surface">
                  <Image
                    src={other.avatarUrl}
                    alt={other.displayName}
                    fill
                    unoptimized
                    sizes="48px"
                    className="object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display text-sm font-bold uppercase tracking-[-0.01em] text-tsl-white transition-colors group-hover:text-tsl-blue">
                    {other.displayName}
                  </p>
                  <p className="truncate text-[9px] uppercase tracking-[0.14em] text-tsl-grey">
                    {other.role} / {other.startupName}
                  </p>
                </div>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-tsl-grey transition-colors group-hover:text-tsl-blue" />
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </main>
  );
}
