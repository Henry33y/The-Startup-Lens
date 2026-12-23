import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, MapPin } from "lucide-react";
import Reveal from "@/components/shared/motion/Reveal";
import { getStageTone } from "@/components/startups/stages/model/stageTone";
import type { StartupProfile } from "@/components/startups/detail/model/startupProfile";

const DATE_FORMAT: Intl.DateTimeFormatOptions = {
  month: "short",
  year: "numeric",
};
const COPY_REVEAL_DELAY_SECONDS = 0.08;

interface StartupHeroProps {
  profile: StartupProfile;
}

export default function StartupHero({ profile }: StartupHeroProps) {
  const tone = getStageTone(profile.stage);
  const documentedSince = profile.createdAt
    ? new Date(profile.createdAt).toLocaleDateString("en-US", DATE_FORMAT)
    : null;

  return (
    <section>
      <Reveal>
        <Link
          href="/startups"
          className="inline-flex min-h-11 items-center gap-2 rounded-full pr-2 text-[11px] uppercase tracking-[0.18em] text-tsl-grey transition-colors hover:text-tsl-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tsl-blue focus-visible:ring-offset-2 focus-visible:ring-offset-tsl-black"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to all startups
        </Link>
      </Reveal>

      <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-tsl-surface">
            <Image
              src={profile.coverImageUrl}
              alt=""
              fill
              priority
              unoptimized
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />

            <span className="absolute inset-x-4 top-4 flex items-start justify-between gap-2">
              <span className="min-w-0 truncate bg-tsl-blue px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.14em] text-tsl-black">
                {profile.category}
              </span>
              <span
                className={`inline-flex min-w-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.12em] ${tone.chip}`}
              >
                <span className={`h-1 w-1 shrink-0 rounded-full ${tone.dot}`} />
                <span className="truncate">{profile.stage}</span>
              </span>
            </span>
          </div>
        </Reveal>

        <Reveal
          className="lg:col-span-6"
          delay={COPY_REVEAL_DELAY_SECONDS}
        >
          <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-tsl-grey">
            <span className="h-1.5 w-1.5 rounded-full bg-tsl-blue" />
            Startup index
          </div>

          <h1 className="mt-4 font-inter text-[clamp(2.6rem,5.4vw,4.8rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-tsl-white">
            {profile.name}
          </h1>

          <p className="mt-5 max-w-xl font-inter text-lg leading-relaxed text-tsl-white-soft/80">
            {profile.tagline}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] uppercase tracking-[0.16em] text-tsl-grey">
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-tsl-blue" />
              {profile.city ? `${profile.city}, ` : ""}
              {profile.country}
            </span>
            {documentedSince && (
              <>
                <span className="text-tsl-grey/40">/</span>
                <span>Documented since {documentedSince}</span>
              </>
            )}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/signup"
              className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-tsl-blue px-6 py-3 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-tsl-black transition-colors duration-300 hover:bg-tsl-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tsl-blue focus-visible:ring-offset-2 focus-visible:ring-offset-tsl-black"
            >
              Request an intro
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="/builders"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-tsl-dark-grey px-6 py-3 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-tsl-white-soft transition-colors duration-300 hover:border-tsl-blue/60 hover:text-tsl-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tsl-blue focus-visible:ring-offset-2 focus-visible:ring-offset-tsl-black"
            >
              Meet the builders
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
