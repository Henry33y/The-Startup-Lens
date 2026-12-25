import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Layers, MapPin, ShieldCheck } from "lucide-react";
import { Builder } from "@/types";

const STAGE_STYLES: Record<string, string> = {
  launched: "bg-tsl-blue text-tsl-black",
  mvp: "bg-tsl-blue/15 text-tsl-blue border border-tsl-blue/30",
  idea: "bg-tsl-surface border border-tsl-surface-border text-tsl-grey",
};

interface BuilderCardProps {
  builder: Builder;
  index?: number;
  priority?: boolean;
}

export default function BuilderCard({
  builder,
  index,
  priority = false,
}: BuilderCardProps) {
  const stageStyle =
    STAGE_STYLES[builder.stage.toLowerCase()] ?? STAGE_STYLES.idea;
  const joinedYear = new Date(builder.createdAt).getFullYear();
  const order =
    typeof index === "number" ? String(index + 1).padStart(2, "0") : null;

  return (
    <Link
      href={`/builders/${builder.username}`}
      className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[26px] border border-tsl-surface-border bg-tsl-surface-elevated p-6 transition-all duration-300 hover:-translate-y-1 hover:border-tsl-blue hover:shadow-[0_20px_50px_-20px_rgba(56,189,248,0.35)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tsl-blue focus-visible:ring-offset-2 focus-visible:ring-offset-tsl-black"
    >
      <div>
        {/* Top Pass Header */}
        <div className="flex items-center justify-between gap-2 border-b border-tsl-surface-border pb-4">
          <div className="flex items-center gap-2">
            {order && (
              <span className="font-sans text-[10px] font-bold tracking-[0.01em] text-tsl-grey">
                #{order}
              </span>
            )}
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-sans text-[9px] font-bold tracking-[0.01em] ${stageStyle}`}
            >
              {builder.stage}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {builder.featured && (
              <span className="inline-flex items-center gap-1 font-sans text-[10px] font-semibold tracking-[0.01em] text-tsl-blue">
                <ShieldCheck className="h-3.5 w-3.5" />
                Verified
              </span>
            )}
          </div>
        </div>

        {/* Colored Portrait + Identity */}
        <div className="mt-5 flex items-center gap-4">
          <div className="relative h-20 w-20 shrink-0 -rotate-2 overflow-hidden rounded-[1.5rem] border-2 border-white bg-tsl-surface shadow-[0_16px_36px_-18px_rgba(2,20,38,0.5)] transition-all duration-300 group-hover:rotate-0 group-hover:border-tsl-blue motion-reduce:transition-none">
            <Image
              src={builder.avatarUrl}
              alt=""
              fill
              priority={priority}
              unoptimized
              sizes="80px"
              className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="lens-serif truncate text-2xl text-tsl-white transition-colors group-hover:text-tsl-blue">
              {builder.displayName}
            </h3>
            <p className="mt-0.5 truncate font-sans text-[11px] text-tsl-grey">
              @{builder.username}
            </p>
            <p className="mt-1.5 flex items-center gap-1.5 font-sans text-[10px] tracking-[0.01em] text-tsl-white-soft">
              <MapPin className="h-3 w-3 shrink-0 text-tsl-blue" />
              <span className="truncate">
                {builder.city ? `${builder.city}, ` : ""}
                {builder.country}
              </span>
            </p>
          </div>
        </div>

        {/* Venture Highlight Pill */}
        <div className="mt-5 flex flex-col gap-1 rounded-2xl border border-tsl-blue/20 bg-tsl-blue/[0.06] px-4 py-3 min-[420px]:flex-row min-[420px]:items-center min-[420px]:justify-between min-[420px]:gap-3">
          <div className="min-w-0">
            <p className="flex items-center gap-1.5 font-sans text-[9px] tracking-[0.01em] text-tsl-blue">
              <Layers className="h-3 w-3" />
              Building
            </p>
            <p className="mt-0.5 truncate font-display text-sm font-bold tracking-tight text-tsl-white">
              {builder.startupName}
            </p>
          </div>
          <span className="font-sans text-[10px] tracking-[0.01em] text-tsl-grey min-[420px]:max-w-[45%] min-[420px]:shrink-0 min-[420px]:truncate min-[420px]:text-right">
            {builder.role}
          </span>
        </div>

        {/* Bio */}
        <p className="mt-4 line-clamp-2 font-inter text-sm leading-relaxed text-tsl-white-soft">
          {builder.bio}
        </p>
      </div>

      {/* Skills + Footer Action */}
      <div className="mt-6 pt-2">
        <div className="flex flex-wrap gap-1.5">
          {builder.skills.slice(0, 3).map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-tsl-surface-border bg-tsl-surface px-2.5 py-1 font-sans text-[9px] tracking-[0.01em] text-tsl-white-soft"
            >
              {skill}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-tsl-surface-border pt-4">
          <span className="font-sans text-[10px] tracking-[0.01em] text-tsl-grey">
            Since {joinedYear}
          </span>
          <span className="inline-flex items-center gap-1.5 font-sans text-[10px] font-bold tracking-[0.01em] text-tsl-blue">
            <span>View Dossier</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-tsl-blue/30 bg-tsl-blue/10 text-tsl-blue transition-colors duration-300 group-hover:bg-tsl-blue group-hover:text-tsl-black">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
}
