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
      className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[26px] border border-tsl-surface-border bg-tsl-surface-elevated p-6 transition-all duration-300 hover:-translate-y-1 hover:border-tsl-blue hover:shadow-[0_20px_50px_-20px_rgba(0,212,255,0.35)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tsl-blue focus-visible:ring-offset-2 focus-visible:ring-offset-tsl-black"
    >
      <div>
        {/* Top Pass Header */}
        <div className="flex items-center justify-between gap-2 border-b border-tsl-surface-border pb-4">
          <div className="flex items-center gap-2">
            {order && (
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-tsl-grey">
                #{order}
              </span>
            )}
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.16em] ${stageStyle}`}
            >
              {builder.stage}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {builder.featured && (
              <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-tsl-blue">
                <ShieldCheck className="h-3.5 w-3.5" />
                Verified
              </span>
            )}
          </div>
        </div>

        {/* Colored Portrait + Identity */}
        <div className="mt-5 flex items-center gap-4">
          <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 border-tsl-surface-border bg-tsl-surface transition-colors duration-300 group-hover:border-tsl-blue">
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
            <h3 className="truncate font-display text-xl font-bold uppercase tracking-tight text-tsl-white transition-colors group-hover:text-tsl-blue sm:text-[22px]">
              {builder.displayName}
            </h3>
            <p className="mt-0.5 truncate font-mono text-[11px] text-tsl-grey">
              @{builder.username}
            </p>
            <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-tsl-white-soft">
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
            <p className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-tsl-blue">
              <Layers className="h-3 w-3" />
              Building
            </p>
            <p className="mt-0.5 truncate font-display text-sm font-bold uppercase tracking-tight text-tsl-white">
              {builder.startupName}
            </p>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-tsl-grey min-[420px]:max-w-[45%] min-[420px]:shrink-0 min-[420px]:truncate min-[420px]:text-right">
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
              className="rounded-full border border-tsl-surface-border bg-tsl-surface px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-tsl-white-soft"
            >
              {skill}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-tsl-surface-border pt-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-tsl-grey">
            Since {joinedYear}
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-tsl-blue">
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
