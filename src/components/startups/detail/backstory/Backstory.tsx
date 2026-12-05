import Reveal from "@/components/shared/motion/Reveal";

interface BackstoryProps {
  title: string;
  paragraphs: string[];
}

export default function Backstory({ title, paragraphs }: BackstoryProps) {
  return (
    <Reveal>
      <section className="border-t border-tsl-dark-grey/60 pt-12">
        <p className="flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-tsl-grey">
          <span className="h-1.5 w-1.5 rounded-full bg-tsl-blue" />
          Why they started
        </p>

        <h2 className="mt-5 max-w-3xl font-inter text-3xl font-semibold leading-tight tracking-[-0.03em] text-tsl-white sm:text-4xl">
          {title}
        </h2>

        <div className="mt-7 max-w-3xl space-y-5 font-inter text-base leading-relaxed text-tsl-white-soft/80 sm:text-lg">
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </section>
    </Reveal>
  );
}
