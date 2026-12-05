import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionIntro from "@/components/landing/shared/SectionIntro";
import Reveal from "@/components/landing/shared/Reveal";
import JournalCard from "@/components/landing/journal/components/JournalCard";
import { DEMO_STORIES } from "@/data/demo/stories";

const CARD_STAGGER_SECONDS = 0.09;

export default function JournalSection() {
  const stories = DEMO_STORIES.slice(0, 3);

  return (
    <section className="relative bg-lens-charcoal py-24 sm:py-32">
      <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionIntro
            eyebrow="The journal"
            title={
              <>
                Worth your next
                <br />
                <span className="text-tsl-grey">five minutes.</span>
              </>
            }
            description="The latest from the Lens: reported stories, field notes, and the context behind the build."
          />

          <Link
            href="/stories"
            className="group inline-flex shrink-0 items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-tsl-grey transition-colors hover:text-tsl-white"
          >
            All stories
            <ArrowUpRight className="h-4 w-4 text-tsl-blue transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {stories.map((story, index) => (
            <Reveal key={story.id} delay={index * CARD_STAGGER_SECONDS}>
              <JournalCard story={story} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
