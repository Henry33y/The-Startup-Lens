import SectionIntro from "@/components/landing/shared/SectionIntro";
import Reveal from "@/components/landing/shared/Reveal";
import PathCard from "@/components/landing/paths/components/PathCard";
import { PATHS } from "@/components/landing/paths/data/paths";

const CARD_STAGGER_SECONDS = 0.12;

export default function PathsSection() {
  return (
    <section className="relative bg-lens-pine py-24 sm:py-32">
      <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <SectionIntro
          align="center"
          eyebrow="Join the Lens"
          title={
            <>
              Two ways in.{" "}
              <span className="text-tsl-grey">Same lens.</span>
            </>
          }
          description="Read the signal or be the signal. Either way, you get closer to the work that matters."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {PATHS.map((path, index) => (
            <Reveal
              key={path.id}
              delay={index * CARD_STAGGER_SECONDS}
              className="h-full"
            >
              <PathCard path={path} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
