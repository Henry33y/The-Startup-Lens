import Link from "next/link";
import { ArrowLeft, Compass, Radio, Users, Rocket, BookOpen } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-3 pb-3 pt-[92px] sm:px-5 sm:pb-5 sm:pt-[104px]">
      <div className="lens-panel lens-panel-light w-full max-w-3xl space-y-8 px-6 py-14 text-center sm:px-10 sm:py-20">

        <div className="relative mx-auto w-24 h-24 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-tsl-blue/30" />
          <div className="absolute inset-2 rounded-full border border-tsl-blue/50" />
          <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-tsl-blue bg-tsl-surface text-tsl-blue">
            <Radio className="w-7 h-7" />
          </div>
        </div>

        <div className="space-y-3">
          <div className="lens-eyebrow">
            <span>Signal lost · Error 404</span>
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-tsl-white">
            Out of <span className="lens-serif lens-highlight">radar range</span>
          </h1>
          <p className="text-tsl-grey text-base sm:text-lg max-w-lg mx-auto font-sans">
            The page, founder profile, or startup artifact you requested does not exist or has moved across the ecosystem.
          </p>
        </div>

        <div className="pt-4 border-t border-tsl-dark-grey/60 space-y-4">
          <p className="text-xs font-sans text-tsl-grey tracking-[0.01em]">
            Find your way back:
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center space-x-2 min-h-11 px-4 py-3.5 bg-tsl-blue text-tsl-black font-display text-xs font-bold tracking-[0.01em] hover:bg-tsl-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return home</span>
            </Link>
            <Link
              href="/stories"
              className="inline-flex items-center space-x-2 min-h-11 px-4 py-3.5 bg-tsl-surface border border-tsl-dark-grey text-xs font-sans text-tsl-white hover:border-tsl-blue hover:text-tsl-blue transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5 text-tsl-blue" />
              <span>Stories</span>
            </Link>
            <Link
              href="/builders"
              className="inline-flex items-center space-x-2 min-h-11 px-4 py-3.5 bg-tsl-surface border border-tsl-dark-grey text-xs font-sans text-tsl-white hover:border-tsl-blue hover:text-tsl-blue transition-colors"
            >
              <Users className="w-3.5 h-3.5 text-tsl-blue" />
              <span>Builders</span>
            </Link>
            <Link
              href="/startups"
              className="inline-flex items-center space-x-2 min-h-11 px-4 py-3.5 bg-tsl-surface border border-tsl-dark-grey text-xs font-sans text-tsl-white hover:border-tsl-blue hover:text-tsl-blue transition-colors"
            >
              <Rocket className="w-3.5 h-3.5 text-tsl-blue" />
              <span>Startups</span>
            </Link>
            <Link
              href="/discover"
              className="inline-flex items-center space-x-2 min-h-11 px-4 py-3.5 bg-tsl-surface border border-tsl-dark-grey text-xs font-sans text-tsl-white hover:border-tsl-blue hover:text-tsl-blue transition-colors"
            >
              <Compass className="w-3.5 h-3.5 text-tsl-blue" />
              <span>Discover</span>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
