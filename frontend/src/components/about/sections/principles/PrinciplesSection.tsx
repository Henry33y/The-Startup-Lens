import SectionHeading from "@/components/shared/section-heading/SectionHeading";
import Reveal from "@/components/shared/motion/Reveal";

const PRINCIPLES = [
  {
    number: "01",
    title: "Raw progress",
    tagline: "The journey matters, not only the polished outcome.",
    description:
      "Real innovation is iterative, demanding, and often uncertain. The early chapters of building hold far greater value than retroactive victory narratives.",
  },
  {
    number: "02",
    title: "Signal over noise",
    tagline: "Meaningful discovery rather than endless content.",
    description:
      "The ecosystem doesn't need more generic commentary or algorithmic churn. We focus on verified builder updates, genuine traction, and distinct ideas.",
  },
  {
    number: "03",
    title: "Community with identity",
    tagline: "Participate, contribute, follow journeys, and belong.",
    description:
      "We reject passive audiences. Founders, early believers, operators, and ecosystem peers belong to a shared identity where progress is documented openly.",
  },
];

const REVEAL_DELAY_SECONDS = 0.06;

export default function PrinciplesSection() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <SectionHeading
          eyebrow="What we believe"
          title="Three principles."
          description="How we see the world shapes what we choose to document."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PRINCIPLES.map((principle, index) => (
            <Reveal
              key={principle.number}
              delay={index * REVEAL_DELAY_SECONDS}
              className="h-full"
            >
              <div className="group flex h-full flex-col rounded-[28px] bg-tsl-surface-elevated p-7 transition-colors duration-300 hover:bg-[#111] sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-tsl-blue">
                    {principle.number}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-tsl-dark-grey transition-colors duration-300 group-hover:bg-tsl-blue" />
                </div>

                <h3 className="mt-8 font-display text-2xl font-bold uppercase leading-[1.05] tracking-[-0.02em] text-tsl-white transition-colors duration-300 group-hover:text-tsl-blue">
                  {principle.title}
                </h3>

                <p className="mt-3 text-[10px] uppercase leading-relaxed tracking-[0.14em] text-tsl-white-soft/70">
                  {principle.tagline}
                </p>

                <p className="mt-4 font-inter text-sm leading-relaxed text-tsl-grey">
                  {principle.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
