import Reveal from "@/components/shared/motion/Reveal";
import {
  MANIFESTO_DESCRIPTION,
  MANIFESTO_EYEBROW,
  MANIFESTO_HEADLINE,
  MANIFESTO_HEADLINE_MUTED,
  MANIFESTO_NOTE,
} from "@/components/landing/manifesto/data/copy";

export default function ManifestoSection() {
  return (
    <section className="lens-section-blue relative py-24 sm:py-32">
      <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-tsl-grey">
              <span className="h-1.5 w-1.5 rounded-full bg-tsl-blue" />
              {MANIFESTO_EYEBROW}
            </div>
            <p className="mt-6 max-w-sm font-inter text-base leading-relaxed text-tsl-white-soft/75">
              {MANIFESTO_DESCRIPTION}
            </p>
            <p className="mt-4 max-w-sm text-[11px] uppercase leading-relaxed tracking-[0.14em] text-tsl-grey/70">
              {MANIFESTO_NOTE}
            </p>
          </Reveal>

          <Reveal className="lg:col-span-8" delay={0.1}>
            <h2 className="font-inter text-[clamp(2rem,4.6vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.05em] text-tsl-white">
              {MANIFESTO_HEADLINE}
              <br />
              <span className="text-tsl-grey">{MANIFESTO_HEADLINE_MUTED}</span>
            </h2>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
