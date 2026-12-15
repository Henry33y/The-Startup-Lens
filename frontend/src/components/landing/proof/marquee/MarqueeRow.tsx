import type { CityHub } from "@/components/landing/proof/data/city-hubs";

interface MarqueeRowProps {
  cities: CityHub[];
  direction: "left" | "right";
}

export default function MarqueeRow({ cities, direction }: MarqueeRowProps) {
  const animationClass =
    direction === "left" ? "lens-marquee-left" : "lens-marquee-right";

  return (
    <div className={`flex w-max ${animationClass}`}>
      {[0, 1].map((groupIndex) => (
        <div
          key={groupIndex}
          className="flex shrink-0 items-baseline"
          aria-hidden={groupIndex === 1}
        >
          {cities.map((city) => (
            <div
              key={`${groupIndex}-${city.name}`}
              className="flex shrink-0 items-baseline gap-2 pr-12 sm:pr-16"
            >
              <span className="font-inter text-2xl font-semibold tracking-[-0.04em] text-tsl-white-soft/35 transition-colors duration-300 hover:text-tsl-white/80 sm:text-3xl">
                {city.name}
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-tsl-grey/45">
                {city.code}
              </span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
