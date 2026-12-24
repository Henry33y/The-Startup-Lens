import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";

export default function AdminDashboardPage() {
  return (
    <main className="min-h-screen px-3 pb-3 pt-[92px] sm:px-5 sm:pb-5 sm:pt-[104px]">
      <div className="lens-panel lens-panel-light mx-auto w-full max-w-5xl space-y-8 px-6 py-12 sm:px-10 sm:py-16">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center space-x-2 text-xs font-sans text-tsl-grey hover:text-tsl-blue transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to platform</span>
        </Link>

        <div className="surface-card space-y-6 border border-tsl-dark-grey p-8 sm:p-12">
          <div className="lens-eyebrow">
            <Shield className="w-3.5 h-3.5" />
            <span>Ecosystem admin portal</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-tsl-white">
            The Startup Lens <span className="lens-serif lens-highlight">CMS portal</span>
          </h1>

          <p className="text-tsl-grey text-base sm:text-lg font-sans max-w-2xl leading-relaxed">
            The editorial curation pipeline and submission review dashboard are currently in private beta for vetted editors and contributors.
          </p>

          <div className="pt-6 border-t border-tsl-dark-grey/60 flex flex-wrap gap-4">
            <Link
              href="/login"
              className="inline-flex min-h-11 items-center px-6 py-3 bg-tsl-blue text-tsl-black font-display text-xs font-bold tracking-[0.01em] hover:bg-tsl-white transition-colors"
            >
              Sign in as editor
            </Link>
            <Link
              href="/submit"
              className="inline-flex min-h-11 items-center px-6 py-3 bg-tsl-surface border border-tsl-dark-grey text-tsl-white font-sans text-xs tracking-[0.01em] hover:border-tsl-blue hover:text-tsl-blue transition-colors"
            >
              Submit a startup or story
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
