import Reveal from "@/components/shared/motion/Reveal";

interface EverydayRealityProps {
  reality: string;
}

export default function EverydayReality({ reality }: EverydayRealityProps) {
  return (
    <Reveal>
      <section className="border-t border-tsl-dark-grey/60 pt-12">
        <p className="flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-tsl-blue">
          <span className="h-1.5 w-1.5 rounded-full bg-tsl-blue" />
          The reality on the ground
        </p>
        <p className="mt-6 max-w-3xl font-inter text-xl leading-relaxed text-tsl-white sm:text-2xl sm:leading-relaxed">
          {reality}
        </p>
      </section>
    </Reveal>
  );
}
