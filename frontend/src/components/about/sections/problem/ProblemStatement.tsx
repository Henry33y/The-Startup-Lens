import Reveal from "@/components/shared/motion/Reveal";

const PROBLEM_PARAGRAPHS = [
  {
    text: "Across African tech hubs, extraordinary ideas are being tested and iterated every single day.",
    lead: true,
  },
  {
    text: "Yet the existing media landscape predominantly concentrates on late-stage funding announcements, mega-rounds, and polished victory laps.",
    lead: false,
  },
  {
    text: "The critical inflection points — the scrappy initial prototypes, the tough pivots, the early community experiments, and the quiet milestones — happen entirely out of view.",
    lead: false,
  },
];

const QUOTE =
  "By the time a founder reaches the headlines, ninety percent of their formative journey has already passed unseen.";

export default function ProblemStatement() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <Reveal>
          <p className="flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-tsl-grey">
            <span className="h-1.5 w-1.5 rounded-full bg-tsl-blue" />
            The problem
          </p>

          <h2 className="mt-5 max-w-5xl font-inter text-[clamp(2.2rem,5.2vw,4.5rem)] font-semibold leading-[1.04] tracking-[-0.05em] text-tsl-white">
            Africa isn&apos;t short on builders.
            <br />
            <span className="text-tsl-grey">It&apos;s short on</span>{" "}
            <span className="text-tsl-blue">visibility.</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <div className="space-y-5 font-inter text-sm leading-relaxed text-tsl-white-soft/75 sm:text-base">
              {PROBLEM_PARAGRAPHS.map((paragraph) => (
                <p
                  key={paragraph.text}
                  className={
                    paragraph.lead
                      ? "text-base text-tsl-white/90 sm:text-lg"
                      : undefined
                  }
                >
                  {paragraph.text}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <blockquote className="border-l-2 border-tsl-blue pl-6 font-display text-lg font-semibold uppercase leading-snug tracking-[-0.01em] text-tsl-white sm:text-xl">
              &ldquo;{QUOTE}&rdquo;
            </blockquote>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
