import Image from "next/image";
import LandingButton from "@/components/landing/shared/LandingButton";
import HeroBadge from "@/components/landing/hero/badge/HeroBadge";
import SideRays from "@/components/landing/hero/rays/components/SideRays";
import { DEMO_BUILDERS } from "@/data/demo/builders";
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

const HERO_AVATARS = DEMO_BUILDERS.slice(0, 4);

const HERO_HEADLINE_DELAY = "80ms";
const HERO_COPY_DELAY = "180ms";
const HERO_CTA_DELAY = "260ms";
const HERO_PROOF_DELAY = "340ms";
const HERO_FRAME_DELAY = "420ms";

export default function LandingHero() {
  return (
    <section className="relative isolate overflow-hidden pb-24 pt-32 sm:pt-40 lg:pt-44">
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <SideRays {...RAYS} />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-container flex-col items-center px-6 text-center sm:px-10 lg:px-16 xl:px-20">
        <HeroBadge />

        <h1
          className="lens-rise mt-7 max-w-5xl font-inter text-[clamp(2.85rem,7.2vw,6.5rem)] font-semibold leading-[0.98] tracking-[-0.055em] text-tsl-white"
          style={{ animationDelay: HERO_HEADLINE_DELAY }}
        >
          See what&apos;s being built
          <br />
          <span className="text-tsl-grey">before the headlines.</span>
        </h1>

        <p
          className="lens-rise mt-7 max-w-2xl font-inter text-lg leading-relaxed text-tsl-white-soft/75 sm:text-xl"
          style={{ animationDelay: HERO_COPY_DELAY }}
        >
          The founders, startups, and raw progress shaping Africa&apos;s next
          decade, documented while it&apos;s still happening.
        </p>

        <div
          className="lens-rise mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4"
          style={{ animationDelay: HERO_CTA_DELAY }}
        >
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
            Join the Lens
          </LandingButton>
        </div>

        <div
          className="lens-rise mt-8 flex items-center gap-3 text-xs text-tsl-grey"
          style={{ animationDelay: HERO_PROOF_DELAY }}
        >
          <div className="flex -space-x-2">
            {HERO_AVATARS.map((builder) => (
              <div
                key={builder.id}
                className="relative h-7 w-7 overflow-hidden rounded-full border-2 border-tsl-black"
              >
                <Image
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
            <span className="font-medium text-tsl-white-soft/80">1,420+</span>{" "}
            builders documenting in public
          </span>
        </div>
      </div>

      <div
        className="lens-rise relative z-10 mt-16 sm:mt-20"
        style={{ animationDelay: HERO_FRAME_DELAY }}
      >
        <HeroProductFrame />
      </div>
    </section>
  );
}
