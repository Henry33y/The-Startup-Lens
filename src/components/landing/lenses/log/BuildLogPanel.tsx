import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { BUILD_LOG_STEPS } from "@/components/landing/lenses/data/build-log-steps";
import { DEMO_BUILDERS } from "@/data/demo/builders";

export default function BuildLogPanel() {
  const builder = DEMO_BUILDERS[0];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="relative h-10 w-10 overflow-hidden rounded-full border border-white/10">
          <Image
            src={builder.avatarUrl}
            alt={builder.displayName}
            fill
            sizes="40px"
            className="object-cover"
          />
        </div>
        <div>
          <p className="text-sm font-medium text-white/85">
            {builder.startupName} build log
          </p>
          <p className="flex items-center gap-1.5 text-[10px] text-white/35">
            <MapPin className="h-3 w-3" />
            {builder.city}, {builder.country} · updated 2h ago
          </p>
        </div>
      </div>

      <div>
        {BUILD_LOG_STEPS.map((step, index) => {
          const isLast = index === BUILD_LOG_STEPS.length - 1;

          return (
            <div
              key={step.month}
              className="relative flex gap-4 pb-6 last:pb-0"
            >
              <div className="relative flex flex-col items-center">
                <span
                  className={`relative z-10 mt-1 h-3 w-3 rounded-full border ${
                    isLast
                      ? "border-tsl-blue bg-tsl-blue"
                      : "border-white/20 bg-[#090909]"
                  }`}
                />
                {!isLast && (
                  <span className="absolute top-4 h-full w-px bg-white/10" />
                )}
              </div>
              <div className="flex-1 pb-1">
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="text-[10px] uppercase tracking-[0.18em] text-tsl-grey">
                    {step.month}
                  </span>
                  <span
                    className={`text-sm font-medium ${
                      isLast ? "text-tsl-blue" : "text-white/85"
                    }`}
                  >
                    {step.title}
                  </span>
                </div>
                <p className="mt-1 font-inter text-xs text-tsl-grey">
                  {step.note}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <Link
        href={`/builders/${builder.username}`}
        className="group inline-flex items-center gap-1.5 border-t border-white/5 pt-4 text-[10px] font-medium uppercase tracking-[0.16em] text-tsl-blue hover:text-tsl-white"
      >
        Follow this build
        <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    </div>
  );
}
