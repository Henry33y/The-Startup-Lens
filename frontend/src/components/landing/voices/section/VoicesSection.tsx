import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionIntro from "@/components/landing/shared/SectionIntro";
import Reveal from "@/components/shared/motion/Reveal";
import VoiceCard from "@/components/landing/voices/components/VoiceCard";
import type { FounderDrop } from "@/types";

const CARD_STAGGER_SECONDS = 0.09;

interface VoicesSectionProps {
  drops: FounderDrop[];
}

export default function VoicesSection({ drops }: VoicesSectionProps) {
  const visibleDrops = drops.slice(0, 3);

  if (visibleDrops.length === 0) return null;

  return (
    <section className="relative bg-lens-navy py-24 sm:py-32">
      <div
        className="lens-split-wedge pointer-events-none absolute inset-0 bg-lens-navy-deep"
        aria-hidden="true"
      />
      <div className="relative mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionIntro
            eyebrow="Voices"
            title={
              <>
                The best signal comes
                <br />
                <span className="text-tsl-grey">from the people building.</span>
              </>
            }
            description="Short, unfiltered audio dispatches recorded by founders while the work is still messy."
          />

          <Link
            href="/founder-drops"
            className="group inline-flex shrink-0 items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-tsl-grey transition-colors hover:text-tsl-white"
          >
            All founder drops
            <ArrowUpRight className="h-4 w-4 text-tsl-blue transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {visibleDrops.map((drop, index) => (
            <Reveal
              key={drop.id}
              delay={index * CARD_STAGGER_SECONDS}
              className="h-full"
            >
              <VoiceCard drop={drop} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
