import Reveal from "@/components/shared/motion/Reveal";

interface StartupStatsProps {
  stats: { label: string; value: string }[];
}

export default function StartupStats({ stats }: StartupStatsProps) {
  return (
    <Reveal>
      <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-[24px] bg-tsl-dark-grey/60 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-tsl-surface-elevated p-6 sm:p-8">
            <dt className="text-[10px] uppercase tracking-[0.2em] text-tsl-grey">
              {stat.label}
            </dt>
            <dd className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-tsl-white sm:text-4xl">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </Reveal>
  );
}
