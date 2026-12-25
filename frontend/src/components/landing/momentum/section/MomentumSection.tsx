import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionIntro from "@/components/landing/shared/SectionIntro";
import Reveal from "@/components/shared/motion/Reveal";
import type { MomentumHub } from "@/components/landing/momentum/data/momentum-hubs";

const HUB_STAGGER_SECONDS = 0.07;

interface MomentumSectionProps {
  hubs?: MomentumHub[];
}

export default function MomentumSection({ hubs = [] }: MomentumSectionProps) {
  return (
    <section className="relative bg-lens-cream py-24 sm:py-32">
      <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionIntro
            surface="light"
            eyebrow="Continental momentum"
            title={
              <>
                Africa is building.
                <br />
                <span className="text-[#12202F]/40">
                  One ecosystem, many hubs.
                </span>
              </>
            }
            description="Every city and hub in the index adds its own chapter to the same story."
          />

          <Link
            href="/discover"
            className="group inline-flex shrink-0 items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] min-h-11 text-[#12202F]/60 transition-colors hover:text-[#12202F]"
          >
            Explore the ecosystem
            <ArrowUpRight className="h-4 w-4 text-tsl-blue transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {hubs.length === 0 ? (
          <div className="mt-14 rounded-2xl border border-tsl-black/10 bg-white/40 p-10 text-center">
            <p className="font-inter text-sm text-tsl-black/55">
              Hubs appear here as builders and startups join the index.
            </p>
          </div>
        ) : (
        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {hubs.map((hub, index) => (
            <Reveal key={hub.city} delay={index * HUB_STAGGER_SECONDS}>
              <div className="border-t border-[#12202F]/15 pt-5">
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#12202F]/55">
                  {hub.country} · {hub.city}
                </p>
                <p className="mt-3 font-display text-4xl font-semibold tracking-[-0.04em] text-[#12202F] sm:text-5xl">
                  {hub.builders}
                </p>
                <p className="mt-1 text-[9px] uppercase tracking-[0.16em] text-[#12202F]/55">
                  builders on radar
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        )}
      </div>
    </section>
  );
}
