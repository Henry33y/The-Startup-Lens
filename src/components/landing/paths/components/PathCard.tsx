import LandingButton from "@/components/landing/shared/LandingButton";
import type { LandingPath } from "@/components/landing/paths/data/paths";

interface PathCardProps {
  path: LandingPath;
}

export default function PathCard({ path }: PathCardProps) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[32px] bg-lens-pine-card p-7 sm:p-9">
      <div className="relative flex flex-1 flex-col">
        <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-tsl-grey">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              path.highlight ? "lens-blink bg-tsl-blue" : "bg-tsl-grey/70"
            }`}
          />
          {path.eyebrow}
        </div>

        <h3 className="mt-5 font-inter text-3xl font-semibold tracking-[-0.045em] text-tsl-white sm:text-4xl">
          {path.title}
        </h3>

        <p className="mt-4 max-w-md font-inter text-base leading-relaxed text-tsl-white-soft/70">
          {path.description}
        </p>

        <div className="mt-auto pt-9">
          <LandingButton
            href={path.ctaHref}
            variant={path.highlight ? "primary" : "secondary"}
          >
            {path.ctaLabel}
          </LandingButton>
        </div>
      </div>
    </article>
  );
}
