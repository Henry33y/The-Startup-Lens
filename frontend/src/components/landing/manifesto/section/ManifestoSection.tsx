import Reveal from "@/components/shared/motion/Reveal";
import {
  MANIFESTO_DESCRIPTION,
  MANIFESTO_EYEBROW,
  MANIFESTO_HEADLINE,
  MANIFESTO_HEADLINE_MUTED,
  MANIFESTO_NOTE,
} from "@/components/landing/manifesto/data/copy";
import { resolveContent, SECTION_DEFAULTS } from "@/lib/content/siteContent";

export default function ManifestoSection({ content: remote }: { content?: Record<string, unknown> }) {
  const content = resolveContent(SECTION_DEFAULTS["home.manifesto"], remote);
  if (!content.visible) return null;
  return (
    <section className="lens-section-blue relative py-24 sm:py-32">
      <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <div className="lens-eyebrow">
              {content.eyebrow || MANIFESTO_EYEBROW}
            </div>
            <p className="mt-6 max-w-sm font-inter text-base leading-relaxed text-tsl-white-soft/75">
              {content.body || MANIFESTO_DESCRIPTION}
            </p>
            <p className="mt-4 max-w-sm text-[11px] leading-relaxed tracking-[0.01em] text-tsl-grey/70">
              {MANIFESTO_NOTE}
            </p>
          </Reveal>

          <Reveal className="lg:col-span-8" delay={0.1}>
            <h2 className="font-inter text-[clamp(2rem,4.6vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.05em] text-tsl-white">
              {content.headlineLead || MANIFESTO_HEADLINE}
              <br />
              <span className="lens-serif text-sky-100">{content.headlineHighlight || MANIFESTO_HEADLINE_MUTED}</span>
            </h2>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
