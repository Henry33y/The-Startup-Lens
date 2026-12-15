import {
  Compass,
  Film,
  Globe2,
  MessageSquareCode,
  UserCheck,
} from "lucide-react";
import SectionHeading from "@/components/shared/section-heading/SectionHeading";
import Reveal from "@/components/shared/motion/Reveal";

const PILLARS = [
  {
    id: "media",
    name: "Media",
    icon: Film,
    headline:
      "Stories and founder dispatches capturing the real build process.",
  },
  {
    id: "discovery",
    name: "Discovery",
    icon: Compass,
    headline:
      "A clear way to explore emerging startups and ideas across regions.",
  },
  {
    id: "builders",
    name: "Builders",
    icon: UserCheck,
    headline:
      "Profiles and updates from the people turning ideas into products.",
  },
  {
    id: "community",
    name: "Community",
    icon: MessageSquareCode,
    headline:
      "Direct connections between founders, early supporters, and peers.",
  },
  {
    id: "ecosystem",
    name: "Ecosystem",
    icon: Globe2,
    headline:
      "A broader, grounded view of what is being built across Africa.",
  },
];

const REVEAL_DELAY_SECONDS = 0.05;

export default function PlatformPillars() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <SectionHeading
          eyebrow="What we're building"
          title="One lens, five surfaces."
          description="The Startup Lens is expanding into an interconnected platform where discovery, builder identity, storytelling, and community operate as one ecosystem."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;

            return (
              <Reveal
                key={pillar.id}
                delay={index * REVEAL_DELAY_SECONDS}
                className="h-full"
              >
                <div className="group flex h-full flex-col rounded-[24px] bg-tsl-surface-elevated p-5 transition-colors duration-300 hover:bg-[#111] sm:p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.06] text-tsl-blue transition-colors duration-300 group-hover:bg-tsl-blue group-hover:text-tsl-black">
                    <Icon className="h-4 w-4" />
                  </span>

                  <h3 className="mt-6 font-display text-lg font-bold uppercase leading-[1.05] tracking-[-0.02em] text-tsl-white transition-colors duration-300 group-hover:text-tsl-blue">
                    {pillar.name}
                  </h3>

                  <p className="mt-2 font-inter text-xs leading-relaxed text-tsl-grey">
                    {pillar.headline}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
