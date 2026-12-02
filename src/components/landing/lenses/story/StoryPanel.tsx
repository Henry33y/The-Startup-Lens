import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { DEMO_STORIES } from "@/data/demo/stories";

export default function StoryPanel() {
  const story = DEMO_STORIES[0];

  return (
    <div className="space-y-5">
      <div className="relative aspect-[16/8] overflow-hidden rounded-2xl border border-white/[0.07]">
        <Image
          src={story.coverImageUrl}
          alt={story.title}
          fill
          sizes="(max-width: 1024px) 100vw, 720px"
          className="object-cover"
        />
        <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
          <span className="rounded-full border border-tsl-blue/30 bg-[#090909] px-2.5 py-1 text-[9px] uppercase tracking-[0.16em] text-tsl-blue">
            Featured story
          </span>
          <span className="flex items-center gap-1 rounded-full bg-[#090909] px-2.5 py-1 text-[10px] text-white/60">
            <Clock className="h-3 w-3" />
            {story.readingTime} min read
          </span>
        </div>
      </div>

      <div>
        <p className="text-[10px] uppercase tracking-[0.18em] text-tsl-grey">
          {story.author.name} · {story.category}
        </p>
        <h3 className="mt-2 font-inter text-xl font-semibold leading-snug tracking-[-0.03em] text-tsl-white sm:text-2xl">
          {story.title}
        </h3>
        <p className="mt-3 line-clamp-2 font-inter text-sm leading-relaxed text-tsl-grey">
          {story.excerpt}
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-white/5 pt-4">
        <div className="flex items-center gap-2.5">
          <div className="relative h-8 w-8 overflow-hidden rounded-full border border-white/10">
            <Image
              src={story.author.avatarUrl}
              alt={story.author.name}
              fill
              sizes="32px"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-[11px] font-medium text-white/80">
              {story.author.name}
            </p>
            <p className="text-[10px] text-white/35">{story.author.role}</p>
          </div>
        </div>
        <Link
          href={`/stories/${story.slug}`}
          className="group inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-tsl-blue hover:text-tsl-white"
        >
          Read the story
          <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </div>
  );
}
