import LandingButton from "@/components/landing/shared/LandingButton";
import MaskedLine from "@/components/landing/shared/motion/MaskedLine";
import InteractiveWordmark from "@/components/landing/closing/wordmark/InteractiveWordmark";

const HEADLINE_SECOND_LINE_DELAY = 0.12;

interface ClosingSectionProps {
  builders: number;
  startups: number;
  hubs: number;
}

export default function ClosingSection({
  builders,
  startups,
  hubs,
}: ClosingSectionProps) {
  return (
    <section className="relative overflow-hidden border-t border-tsl-dark-grey/60 pt-28 sm:pt-36">
      <div className="relative z-10 mx-auto w-full max-w-container px-6 text-center sm:px-10 lg:px-16 xl:px-20">
        <div className="mx-auto max-w-3xl">
          <div className="flex items-center justify-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-tsl-grey">
            <span className="h-1.5 w-1.5 rounded-full bg-tsl-blue" />
            The next story
          </div>

          <h2 className="mt-6 font-inter text-4xl font-semibold leading-[1.02] tracking-[-0.05em] text-tsl-white sm:text-6xl">
            <MaskedLine>The next story is already</MaskedLine>
            <MaskedLine delay={HEADLINE_SECOND_LINE_DELAY}>
              <span className="text-tsl-grey">being built.</span>
            </MaskedLine>
          </h2>

          <p className="mx-auto mt-6 max-w-xl font-inter text-base leading-relaxed text-tsl-white-soft/70">
            Follow founders shipping before the headlines, or put your own build
            on the record.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <LandingButton
              href="/discover"
              variant="primary"
              className="w-full sm:w-auto"
            >
              Explore the Lens
            </LandingButton>
            <LandingButton
              href="/signup"
              variant="secondary"
              className="w-full sm:w-auto"
            >
              Create your profile
            </LandingButton>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[10px] uppercase tracking-[0.18em] text-tsl-grey">
            <span>{builders} builders</span>
            <span className="h-1 w-1 rounded-full bg-tsl-grey/50" />
            <span>{startups} startups</span>
            <span className="h-1 w-1 rounded-full bg-tsl-grey/50" />
            <span>{hubs} hubs</span>
          </div>
        </div>
      </div>

      <div className="mt-16 select-none sm:mt-20">
        <InteractiveWordmark />

        <div className="mx-auto mt-6 flex w-full max-w-container items-center justify-center gap-5 px-6 pb-10 sm:px-10 lg:px-16 xl:px-20">
          <span className="h-px flex-1 bg-white/10" />
          <p className="text-center text-[10px] font-medium uppercase tracking-[0.32em] text-tsl-grey sm:text-[11px]">
            The continent, in focus.
          </p>
          <span className="h-px flex-1 bg-white/10" />
        </div>
      </div>
    </section>
  );
}
