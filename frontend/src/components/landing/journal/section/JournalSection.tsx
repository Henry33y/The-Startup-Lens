import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionIntro from "@/components/landing/shared/SectionIntro";
import Reveal from "@/components/shared/motion/Reveal";
import JournalCard from "@/components/landing/journal/components/JournalCard";
import type { Story } from "@/types";

const CARD_STAGGER_SECONDS = 0.09;

interface JournalSectionProps {
  stories: Story[];
}

export default function JournalSection({ stories }: JournalSectionProps) {
  const latestStories = stories.slice(0, 3);

  return (
    <section className="lens-section-light relative bg-tsl-black-soft py-24 sm:py-32">
      <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionIntro
            eyebrow="The journal"
            title={
              <>
                Worth your next
                <br />
                <span className="lens-serif lens-highlight">five minutes.</span>
              </>
            }
            description="Latest reported stories and field notes."
          />

          <Link
            href="/stories"
            className="group inline-flex shrink-0 items-center gap-2 text-xs font-medium tracking-[0.01em] text-tsl-grey transition-colors hover:text-tsl-white"
          >
            All stories
            <ArrowUpRight className="h-4 w-4 text-tsl-blue transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {latestStories.length > 0 ? (
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {latestStories.map((story, index) => (
              <Reveal key={story.id} delay={index * CARD_STAGGER_SECONDS}>
                <JournalCard story={story} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-2xl border border-tsl-dark-grey/60 bg-tsl-surface p-10 text-center">
            <p className="font-inter text-sm text-tsl-grey">
              No stories published yet.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
