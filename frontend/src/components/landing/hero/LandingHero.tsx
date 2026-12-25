import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Clapperboard,
  Rocket,
  Users,
} from "lucide-react";
import type { Builder, FounderDrop, Story } from "@/types";
import type { PublicStartup } from "@/lib/api/public";

const EXPLORE_LINKS = [
  { label: "Stories", href: "/stories", icon: BookOpen },
  { label: "Builders", href: "/builders", icon: Users },
  { label: "Startups", href: "/startups", icon: Rocket },
  { label: "Founder Drops", href: "/founder-drops", icon: Clapperboard },
  { label: "Events", href: "/events", icon: CalendarDays },
] as const;

const PHOTO_TILE_CLASS =
  "relative overflow-hidden rounded-[1.35rem] border-4 border-white bg-white shadow-[0_24px_50px_-24px_rgba(18,32,47,0.45)]";

const PHOTO_LABEL_CLASS =
  "absolute bottom-3 left-3 rounded-full bg-white/92 px-2.5 py-1 text-[11px] font-semibold tracking-[-0.01em] text-[#12202F] shadow-sm backdrop-blur";

interface LandingHeroProps {
  builders: Builder[];
  startups: PublicStartup[];
  stories: Story[];
  drops: FounderDrop[];
}

// The homepage passes the full live collections; the approved hero only
// surfaces builders (avatar proof below) and links out to the rest, so the
// other collections are accepted here but intentionally not rendered.
export default function LandingHero({ builders }: LandingHeroProps) {
  const heroAvatars = builders.slice(0, 4);
  const builderLabel = `${builders.length} ${
    builders.length === 1 ? "builder" : "builders"
  }`;

  return (
    <section className="relative overflow-hidden bg-[#0A0F18] px-3 pb-4 pt-[92px] text-[#12202F] sm:px-5 sm:pb-5 sm:pt-[104px]">
      <div className="lens-hero-panel relative mx-auto flex min-h-[calc(100svh-112px)] w-full max-w-[1400px] flex-col overflow-hidden rounded-[2rem] px-5 pb-6 pt-10 shadow-[0_32px_80px_-40px_rgba(0,0,0,0.75)] sm:rounded-[2.75rem] sm:px-10 sm:pb-8 lg:min-h-[calc(100svh-128px)] lg:px-16 lg:pb-10 lg:pt-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-sky-200/35 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl"
        />

        {/* Desktop documentary tiles hang around the copy rather than sitting
            inside a product/dashboard frame. They are decorative mood imagery;
            the real destinations are the labelled links below. */}
        <div
          aria-hidden="true"
          className="lens-hero-sway pointer-events-none absolute left-[3.5%] top-10 z-0 hidden w-[200px] flex-col items-center xl:flex 2xl:w-[220px]"
        >
          <span className="h-14 w-px bg-[#12202F]/25" />
          <figure
            className={`${PHOTO_TILE_CLASS} aspect-[4/5] w-full -rotate-3`}
          >
            <Image
              src="/logos/stories-hero.jpg"
              alt=""
              fill
              priority
              sizes="210px"
              className="object-cover object-[30%_32%]"
            />
            <figcaption className={PHOTO_LABEL_CLASS}>Stories</figcaption>
          </figure>
        </div>

        <div
          aria-hidden="true"
          className="lens-hero-sway pointer-events-none absolute right-[2%] top-24 z-0 hidden w-[220px] flex-col items-center xl:flex 2xl:w-[245px]"
          style={{ animationDelay: "-2.5s" }}
        >
          <span className="h-10 w-px bg-[#12202F]/25" />
          <figure
            className={`${PHOTO_TILE_CLASS} aspect-[4/3] w-full rotate-3`}
          >
            <Image
              src="/two-men-producing-radio-show-at-home.jpg"
              alt=""
              fill
              sizes="235px"
              className="object-cover object-center"
            />
            <figcaption className={PHOTO_LABEL_CLASS}>
              Founder Drops
            </figcaption>
          </figure>
        </div>

        <div
          aria-hidden="true"
          className="lens-hero-sway pointer-events-none absolute bottom-32 left-[4.5%] z-0 hidden w-[235px] xl:block 2xl:w-[260px]"
          style={{ animationDelay: "-5s" }}
        >
          <figure
            className={`${PHOTO_TILE_CLASS} aspect-[16/10] w-full rotate-2`}
          >
            <Image
              src="/logos/pexels-kingjulas-10353711 (1).jpg"
              alt=""
              fill
              sizes="250px"
              className="object-cover object-[50%_68%]"
            />
            <figcaption className={PHOTO_LABEL_CLASS}>Builders</figcaption>
          </figure>
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center text-center">
          <p className="lens-rise inline-flex min-h-9 items-center gap-2 rounded-full border border-[#12202F]/10 bg-white/65 px-4 py-2 text-xs font-semibold tracking-[-0.01em] text-[#31536E] shadow-sm backdrop-blur sm:text-[13px]">
            <span className="h-2 w-2 rounded-full bg-[#38A8D8]" />
            Documenting Africa&apos;s unseen builders
          </p>

          <h1
            className="lens-rise mt-6 font-inter text-[clamp(2.9rem,6.4vw,5rem)] font-semibold leading-[0.98] tracking-[-0.055em] text-[#12202F]"
            style={{ animationDelay: "80ms" }}
          >
            <span className="block">See what&apos;s being built{" "}</span>
            <span className="block">
              before the{" "}
              <span className="lens-hero-serif lens-hero-highlight">
                headlines.
              </span>
            </span>
          </h1>

          <p
            className="lens-rise mt-6 max-w-xl font-inter text-base leading-relaxed text-[#3D5064] sm:text-lg"
            style={{ animationDelay: "160ms" }}
          >
            Documenting Africa&apos;s founders and early-stage startups while
            the work is still happening.
          </p>

          <div
            className="lens-rise mt-8 flex w-full max-w-md flex-col items-stretch justify-center gap-3 min-[360px]:flex-row sm:w-auto sm:max-w-none"
            style={{ animationDelay: "240ms" }}
          >
            <Link
              href="/stories"
              className="group inline-flex min-h-[52px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#12202F] px-3 sm:gap-2 py-3.5 text-sm font-semibold tracking-[-0.01em] text-white sm:px-7 sm:text-[15px] shadow-[0_18px_36px_-20px_rgba(18,32,47,0.75)] transition-colors duration-300 hover:bg-[#0B5E8C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0277B6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F1E7] sm:flex-none"
            >
              Explore Stories
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="/signup"
              className="group inline-flex min-h-[52px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border sm:gap-2 border-[#12202F]/15 bg-white/65 px-3 py-3.5 text-sm font-semibold tracking-[-0.01em] text-[#12202F] sm:px-7 sm:text-[15px] backdrop-blur transition-colors duration-300 hover:border-[#0277B6]/40 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0277B6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F1E7] sm:flex-none"
            >
              Join the Lens
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Live proof from the API only: real builder avatars and count,
              hidden entirely when no builders are published yet. */}
          {builders.length > 0 && (
            <div
              className="lens-rise mt-7 flex items-center justify-center gap-3 text-xs text-[#3D5064] sm:text-[13px]"
              style={{ animationDelay: "320ms" }}
            >
              <div className="flex -space-x-2">
                {heroAvatars.map((builder) => (
                  <div
                    key={builder.id}
                    className="relative h-7 w-7 overflow-hidden rounded-full border-2 border-white bg-white shadow-sm"
                  >
                    <Image
                      unoptimized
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
                <span className="font-semibold text-[#12202F]">
                  {builderLabel}
                </span>{" "}
                documenting in public
              </span>
            </div>
          )}

          {/* Mobile/tablet collage: staggered, in-flow and label-led so it
              never overlaps the headline or clips at the panel edge. */}
          <div
            aria-hidden="true"
            className="lens-rise mt-9 grid w-full max-w-xl grid-cols-3 items-start gap-2.5 sm:gap-4 xl:hidden"
            style={{ animationDelay: "360ms" }}
          >
            <figure
              className={`${PHOTO_TILE_CLASS} aspect-[3/4] -rotate-2 border-[3px]`}
            >
              <Image
                src="/logos/stories-hero.jpg"
                alt=""
                fill
                priority
                sizes="(max-width: 640px) 31vw, 180px"
                className="object-cover object-[30%_32%]"
              />
              <figcaption className={`${PHOTO_LABEL_CLASS} bottom-2 left-2 px-2 text-[10px] sm:text-[11px]`}>
                Stories
              </figcaption>
            </figure>
            <figure
              className={`${PHOTO_TILE_CLASS} mt-5 aspect-[3/4] rotate-2 border-[3px]`}
            >
              <Image
                src="/two-men-producing-radio-show-at-home.jpg"
                alt=""
                fill
                sizes="(max-width: 640px) 31vw, 180px"
                className="object-cover object-center"
              />
              <figcaption className={`${PHOTO_LABEL_CLASS} bottom-2 left-2 px-2 text-[10px] sm:text-[11px]`}>
                Founder Drops
              </figcaption>
            </figure>
            <figure
              className={`${PHOTO_TILE_CLASS} aspect-[3/4] -rotate-1 border-[3px]`}
            >
              <Image
                src="/logos/pexels-kingjulas-10353711 (1).jpg"
                alt=""
                fill
                sizes="(max-width: 640px) 31vw, 180px"
                className="object-cover object-[50%_68%]"
              />
              <figcaption className={`${PHOTO_LABEL_CLASS} bottom-2 left-2 px-2 text-[10px] sm:text-[11px]`}>
                Builders
              </figcaption>
            </figure>
          </div>
        </div>

        <nav
          aria-label="Explore The Startup Lens"
          className="lens-rise relative z-10 mt-8 flex flex-wrap items-center justify-center gap-2 lg:mt-auto lg:pt-12"
          style={{ animationDelay: "400ms" }}
        >
          {EXPLORE_LINKS.map(({ label, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#12202F]/10 bg-white/60 px-4 py-2.5 text-sm font-medium tracking-[-0.01em] text-[#24445E] backdrop-blur transition-colors duration-300 hover:border-[#0277B6]/35 hover:bg-white hover:text-[#12202F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0277B6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F1E7]"
            >
              <Icon className="h-4 w-4 text-[#0277B6]" aria-hidden="true" />
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
