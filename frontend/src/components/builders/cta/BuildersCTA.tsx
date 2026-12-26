"use client";

import { SECTION_DEFAULTS } from "@/lib/content/siteContent";
import { useSiteSection } from "@/lib/content/useSiteSection";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/shared/motion/Reveal";

export default function BuildersCTA() {
  const content = useSiteSection("builders.cta", SECTION_DEFAULTS["builders.cta"]);
  if (!content.visible) return null;
  return (
    <section className="lens-panel-light relative overflow-hidden py-20 text-[#12202F] sm:py-28">
      <div className="mx-auto w-full max-w-container px-6 text-center sm:px-10 lg:px-16 xl:px-20">
        <Reveal className="mx-auto max-w-3xl">
          <div className="lens-eyebrow">
            {content.eyebrow}
          </div>

          <h2 className="mt-6 font-display text-3xl font-bold leading-[0.95] tracking-[-0.03em] text-[#12202F] sm:text-5xl">
            {content.headlineLead}
          </h2>

          <p className="mx-auto mt-5 max-w-xl font-inter text-base leading-relaxed text-[#3D5064] sm:text-lg">
            {content.description}
          </p>

          <div className="mt-8 flex justify-center">
            <Link
              href={content.ctaHref || "/signup"}
              className="group inline-flex items-center justify-center gap-2 min-h-11 rounded-full bg-[#12202F] px-7 py-3.5 font-sans text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#0277B6]"
            >
              {content.ctaLabel || "Claim your builder profile"}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
