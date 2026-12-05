import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/shared/motion/Reveal";

export default function AboutCTA() {
  return (
    <section className="relative overflow-hidden bg-lens-cream py-20 text-tsl-black sm:py-28">
      <div className="mx-auto w-full max-w-container px-6 text-center sm:px-10 lg:px-16 xl:px-20">
        <Reveal className="mx-auto max-w-3xl">
          <div className="flex items-center justify-center gap-3 text-[10px] uppercase tracking-[0.24em] text-tsl-black/50">
            <span className="h-1.5 w-1.5 rounded-full bg-tsl-black" />
            Put yourself on the lens
          </div>

          <h2 className="mt-6 font-display text-3xl font-bold uppercase leading-[0.95] tracking-[-0.03em] text-tsl-black sm:text-5xl">
            Your journey deserves to be seen.
          </h2>

          <p className="mx-auto mt-5 max-w-xl font-inter text-base leading-relaxed text-tsl-black/65 sm:text-lg">
            Building something? Document it. Share it. Let people follow the
            work from the earliest stages.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/signup"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-tsl-black px-7 py-3.5 font-display text-xs font-bold uppercase tracking-widest text-tsl-white transition-colors duration-300 hover:bg-tsl-blue hover:text-tsl-black"
            >
              Create your builder profile
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <Link
              href="/builders"
              className="inline-flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.18em] text-tsl-black/60 transition-colors hover:text-tsl-black"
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
