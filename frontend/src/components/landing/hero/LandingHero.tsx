import Image from "next/image";
import LandingButton from "@/components/landing/shared/LandingButton";
import HeroBadge from "@/components/landing/hero/badge/HeroBadge";
import RotatingHeadline from "@/components/landing/hero/headline/RotatingHeadline";
import SideRays from "@/components/landing/hero/rays/components/SideRays";
import type { Builder, FounderDrop, Story } from "@/types";
import type { PublicStartup } from "@/lib/api/public";
import HeroProductFrame from "./HeroProductFrame";

const RAYS = {
  origin: "top-right",
  rayColor1: "#00D4FF",
  rayColor2: "#7C9CFF",
  speed: 1.1,
  intensity: 1.9,
  spread: 3.4,
  density: 4.5,
  sharpness: 0.55,
  falloff: 1.25,
  glow: 0.7,
  opacity: 0.75,
  followMouse: true,
  mouseInfluence: 0.7,
  intro: true,
} as const;

const HERO_HEADLINE_DELAY = "80ms";
const HERO_COPY_DELAY = "180ms";
const HERO_CTA_DELAY = "260ms";
const HERO_PROOF_DELAY = "340ms";
const HERO_FRAME_DELAY = "420ms";

interface LandingHeroProps {
  builders: Builder[];
  startups: PublicStartup[];
  stories: Story[];
  drops: FounderDrop[];
}

export default function LandingHero({
  builders,
  startups,
  stories,
  drops,
}: LandingHeroProps) {
  const heroAvatars = builders.slice(0, 4);
  const builderLabel = `${builders.length} ${
    builders.length === 1 ? "builder" : "builders"
  }`;

  return (
    <section className="relative isolate overflow-hidden pb-24 pt-32 sm:pt-40 lg:pt-44">
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <SideRays {...RAYS} />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-container flex-col items-center px-6 text-center sm:px-10 lg:px-16 xl:px-20">
        <HeroBadge />

        <div
          className="lens-rise mt-7 w-full max-w-5xl"
          style={{ animationDelay: HERO_HEADLINE_DELAY }}
        >
          <RotatingHeadline />
        </div>

        <p
          className="lens-rise mt-7 max-w-xl font-inter text-base leading-relaxed text-tsl-white-soft/75 sm:text-lg"
          style={{ animationDelay: HERO_COPY_DELAY }}
        >
          Documenting Africa&apos;s founders and early-stage startups while the
          work is still happening.
        </p>

        <div
          className="lens-rise mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4"
          style={{ animationDelay: HERO_CTA_DELAY }}
        >
          <LandingButton
            href="/stories"
            variant="primary"
            className="w-full sm:w-auto"
          >
            Explore Stories
          </LandingButton>
          <LandingButton
            href="/signup"
            variant="secondary"
            className="w-full sm:w-auto"
          >
            Join the Lens
          </LandingButton>
        </div>

        {builders.length > 0 && (
          <div
            className="lens-rise mt-8 flex items-center gap-3 text-xs text-tsl-grey"
            style={{ animationDelay: HERO_PROOF_DELAY }}
          >
            <div className="flex -space-x-2">
              {heroAvatars.map((builder) => (
                <div
                  key={builder.id}
                  className="relative h-7 w-7 overflow-hidden rounded-full border-2 border-tsl-black bg-tsl-surface"
                >
                  <Image unoptimized
                    src={builder.avatarUrl}
                    alt={builder.displayName}
                    fill
                    sizes="28px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
            <span>
              <span className="font-medium text-tsl-white-soft/80">
                {builderLabel}
              </span>{" "}
              documenting in public
            </span>
          </div>
        )}
      </div>

      <div
        className="lens-rise relative z-10 mt-16 sm:mt-20"
        style={{ animationDelay: HERO_FRAME_DELAY }}
      >
        <HeroProductFrame
          builders={builders}
          startups={startups}
          stories={stories}
          drops={drops}
        />
      </div>
    </section>
  );
}
