import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/shared/motion/Reveal";

export default function AboutCTA() {
  return (
    <section className="relative overflow-hidden bg-lens-cream py-20 text-[#12202F] sm:py-28">
      <div className="mx-auto w-full max-w-container px-6 text-center sm:px-10 lg:px-16 xl:px-20">
        <Reveal className="mx-auto max-w-3xl">
          <div className="flex items-center justify-center gap-3 text-[10px] uppercase tracking-[0.24em] text-[#5E7285]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0277B6]" />
            Put yourself on the lens
          </div>

          <h2 className="mt-6 font-display text-3xl font-bold uppercase leading-[0.95] tracking-[-0.03em] text-[#12202F] sm:text-5xl">
            Your journey deserves to be seen.
          </h2>

          <p className="mx-auto mt-5 max-w-xl font-inter text-base leading-relaxed text-[#3D5064] sm:text-lg">
            Building something? Document it. Share it. Let people follow the
            work from the earliest stages.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/signup"
              className="group inline-flex items-center justify-center gap-2 min-h-11 rounded-full bg-[#12202F] px-7 py-3.5 font-display text-xs font-bold uppercase tracking-widest text-white transition-colors duration-300 hover:bg-[#0277B6]"
            >
              Create your builder profile
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <Link
              href="/builders"
              className="inline-flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.18em] min-h-11 text-[#5E7285] transition-colors hover:text-[#12202F]"
            >
              Explore the builders
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
