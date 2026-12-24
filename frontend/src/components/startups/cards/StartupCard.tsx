import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Heart, MapPin, Volume2 } from "lucide-react";
import type { PublicStartup } from "@/lib/api/public";
import { getStageTone } from "@/components/startups/stages/model/stageTone";

interface StartupCardProps {
  startup: PublicStartup;
  index: number;
  priority?: boolean;
}

export default function StartupCard({
  startup,
  index,
  priority = false,
}: StartupCardProps) {
  const tone = getStageTone(startup.stage);
  const order = String(index + 1).padStart(2, "0");
  const founder = startup.founders[0];
  const hasVoice =
    Boolean(startup.audioUrl) || Boolean(startup.spotifyEpisodeUrl);

  return (
    <Link
      href={`/startups/${startup.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-[28px] bg-tsl-surface-elevated transition-colors duration-300 border border-tsl-surface-border/80 hover:border-tsl-blue/60 hover:bg-tsl-surface hover:shadow-md"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-tsl-surface">
        {startup.coverImageUrl ? (
          <Image
            src={startup.coverImageUrl}
            alt={startup.name}
            fill
            priority={priority}
            unoptimized
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        ) : null}

        <span className="absolute left-4 top-4 bg-tsl-blue px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.18em] text-tsl-black">
          {startup.category}
        </span>

        <span
          className={`absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.16em] ${tone.chip}`}
        >
          <span className={`h-1 w-1 rounded-full ${tone.dot}`} />
          {startup.stage}
        </span>

        <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-tsl-black/80 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-tsl-white backdrop-blur-sm">
          <span className="h-1 w-1 rounded-full bg-tsl-blue" />
          {order}
        </span>

        {hasVoice && (
          <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-tsl-black/80 px-2.5 py-1 text-[9px] uppercase tracking-[0.16em] text-tsl-white backdrop-blur-sm">
            <Volume2 className="h-3 w-3 text-tsl-blue" />
            Voice dispatch
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-2xl font-bold uppercase leading-[1.05] tracking-[-0.02em] text-tsl-white transition-colors duration-300 group-hover:text-tsl-blue sm:text-[26px]">
            {startup.name}
          </h3>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-tsl-surface-border bg-tsl-surface text-tsl-white transition-colors duration-300 group-hover:border-tsl-blue group-hover:bg-tsl-blue group-hover:text-white">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>

        <p className="mt-3 line-clamp-2 font-inter text-sm leading-relaxed text-tsl-white-soft/80 sm:text-base">
          {startup.tagline}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] uppercase tracking-[0.16em] text-tsl-grey">
          <span className="flex items-center gap-1.5">
            <MapPin className="h-3 w-3 text-tsl-blue" />
            {startup.city ? `${startup.city}, ` : ""}
            {startup.country}
          </span>
          <span className="flex items-center gap-1.5">
            <Heart className="h-3 w-3 text-tsl-blue" />
            {startup.cheersCount ?? 0} cheers
          </span>
        </div>

        <div className="mt-auto flex items-center justify-between gap-4 pt-6">
          {founder ? (
            <span className="flex min-w-0 items-center gap-3">
              <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full bg-tsl-surface">
                <Image
                  src={founder.avatarUrl}
                  alt={founder.name}
                  fill
                  unoptimized
                  sizes="32px"
                  className="object-cover"
                />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[11px] font-medium text-tsl-white">
                  {founder.name}
                </span>
                <span className="block truncate text-[9px] uppercase tracking-[0.14em] text-tsl-grey">
                  {founder.role}
                </span>
              </span>
            </span>
          ) : (
            <span />
          )}

          <span className="inline-flex shrink-0 items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-tsl-blue transition-colors duration-300 group-hover:underline">
            Read the story
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
