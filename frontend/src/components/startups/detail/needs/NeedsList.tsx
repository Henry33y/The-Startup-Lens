import Reveal from "@/components/shared/motion/Reveal";

interface NeedsListProps {
  startupName: string;
  needs: string[];
}

export default function NeedsList({ startupName, needs }: NeedsListProps) {
  return (
    <Reveal>
      <section className="rounded-[28px] bg-tsl-surface-elevated p-6 sm:p-10">
        <p className="flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-tsl-blue">
          <span className="h-1.5 w-1.5 rounded-full bg-tsl-blue" />
          Open asks
        </p>

        <h2 className="mt-4 font-inter text-2xl font-semibold leading-tight tracking-[-0.03em] text-tsl-white sm:text-3xl">
          What {startupName} needs right now
        </h2>

        <p className="mt-3 max-w-2xl font-inter text-sm leading-relaxed text-tsl-grey">
          The Lens is community-backed. If you or someone you know can help,
          reach out directly.
        </p>

        <ol className="mt-8 space-y-5">
          {needs.map((need, index) => (
            <li key={need} className="flex gap-4">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-tsl-blue font-mono text-[10px] font-bold text-tsl-black">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="pt-1 font-inter text-sm leading-relaxed text-tsl-white-soft/80 sm:text-base">
                {need}
              </p>
            </li>
          ))}
        </ol>
      </section>
    </Reveal>
  );
}
