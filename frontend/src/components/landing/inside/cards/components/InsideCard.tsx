import type { InsideFeature } from "@/components/landing/inside/data/features";
import FeatureVisual, {
  type FeatureVisualData,
} from "@/components/landing/inside/cards/components/FeatureVisual";

interface InsideCardProps {
  feature: InsideFeature;
  data?: FeatureVisualData;
}

export default function InsideCard({ feature, data }: InsideCardProps) {
  const Icon = feature.icon;

  return (
    <article className="group relative flex h-[430px] w-[290px] shrink-0 snap-start flex-col overflow-hidden rounded-[28px] bg-[#0B0B0B] p-5 sm:w-[340px]">
      <div className="relative flex flex-1 items-center justify-center overflow-hidden">
        <FeatureVisual visual={feature.visual} accent={feature.accent} data={data} />
      </div>
      <div className="relative space-y-2 pt-6">
        <div
          className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.18em]"
          style={{ color: feature.accent }}
        >
          <Icon className="h-3.5 w-3.5" />
          <span>{feature.label}</span>
        </div>
        <h3 className="font-inter text-xl font-semibold tracking-[-0.03em] text-tsl-white">
          {feature.title}
        </h3>
        <p className="font-inter text-sm leading-relaxed text-tsl-grey">
          {feature.description}
        </p>
      </div>
    </article>
  );
}
