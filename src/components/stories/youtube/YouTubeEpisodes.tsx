import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";
import type { YouTubeEpisode } from "@/lib/youtube";

const DATE_FORMAT: Intl.DateTimeFormatOptions = {
  day: "numeric",
  month: "short",
  year: "numeric",
};

interface YouTubeEpisodesProps {
  episodes: YouTubeEpisode[];
  channelUrl?: string;
}

export default function YouTubeEpisodes({
  episodes,
  channelUrl,
}: YouTubeEpisodesProps) {
  if (episodes.length === 0) {
    return null;
  }

  return (
    <section className="py-16 sm:py-20 border-t border-tsl-surface-border">
      <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-tsl-blue">
              <Play className="h-3.5 w-3.5" />
              Latest Video Episodes
            </p>
            <h2 className="mt-2 font-inter text-3xl font-semibold tracking-[-0.04em] text-tsl-white sm:text-4xl">
              Watch on YouTube
            </h2>
          </div>

          {channelUrl && (
            <a
              href={channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-tsl-blue hover:underline"
            >
              <span>Visit YouTube Channel</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {episodes.map((ep) => (
            <a
              key={ep.id}
              href={ep.watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col overflow-hidden rounded-[24px] border border-tsl-surface-border bg-tsl-surface-elevated transition-all duration-300 hover:border-tsl-blue hover:bg-tsl-surface hover:shadow-lg"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-tsl-surface">
                <Image
                  src={ep.thumbnailUrl}
                  alt={ep.title}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors group-hover:bg-black/40">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-tsl-blue text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                    <Play className="h-5 w-5 fill-current pl-0.5" />
                  </span>
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <h3 className="line-clamp-2 font-display text-lg font-bold uppercase leading-snug tracking-tight text-tsl-white transition-colors group-hover:text-tsl-blue">
                  {ep.title}
                </h3>

                <div className="mt-4 flex items-center justify-between border-t border-tsl-surface-border pt-3 font-mono text-[11px] text-tsl-grey">
                  <span>
                    {new Date(ep.publishedAt).toLocaleDateString(
                      "en-US",
                      DATE_FORMAT
                    )}
                  </span>
                  <span className="inline-flex items-center gap-1 text-tsl-blue">
                    Watch
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
