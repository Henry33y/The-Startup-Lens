import SectionHeading from "@/components/shared/section-heading/SectionHeading";
import Reveal from "@/components/shared/motion/Reveal";

const QUOTE =
  "We don't just cover the ecosystem. We help make it visible.";

const MISSION =
  "To give early-stage African builders greater visibility by documenting their journeys, helping people discover what they're building, and creating meaningful connections around the work.";

const VISION =
  "To become a leading platform for discovering and understanding the people, startups and ideas shaping Africa's next generation of innovation.";

export default function IdentitySection() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <SectionHeading
          eyebrow="What we are"
          title="A platform for the work before the headlines."
          description="The Startup Lens is a platform for discovering, documenting, and connecting with the people building Africa's next generation of startups."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <blockquote className="border-l-2 border-tsl-blue pl-6 font-display text-2xl font-bold uppercase leading-[1.12] tracking-[-0.02em] text-tsl-blue sm:text-3xl">
              &ldquo;{QUOTE}&rdquo;
            </blockquote>

            <p className="mt-6 max-w-2xl font-inter text-sm leading-relaxed text-tsl-white-soft/75 sm:text-base">
              Media is one way we tell stories, but the platform is built
              around real builders, their progress, and the connections that
              help them grow.
            </p>
          </Reveal>

          <div className="grid gap-4 lg:col-span-5">
            <Reveal delay={0.06}>
              <div className="rounded-[24px] bg-[#0B0B0B] p-6 sm:p-7">
                <p className="text-[10px] uppercase tracking-[0.24em] text-tsl-blue">
                  Our mission
                </p>
                <p className="mt-3 font-inter text-base leading-relaxed text-tsl-white-soft/80 sm:text-lg">
                  {MISSION}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="rounded-[24px] bg-[#0B0B0B] p-6 sm:p-7">
                <p className="text-[10px] uppercase tracking-[0.24em] text-tsl-blue">
                  Our vision
                </p>
                <p className="mt-3 font-inter text-base leading-relaxed text-tsl-white-soft/80 sm:text-lg">
                  {VISION}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
