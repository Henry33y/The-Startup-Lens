import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, ShieldCheck } from "lucide-react";
import { Builder } from "@/types";

const STAGE_STYLES: Record<string, string> = {
  launched: "bg-tsl-blue text-tsl-black",
  mvp: "bg-white/[0.12] text-tsl-white",
  idea: "bg-tsl-black/80 text-tsl-grey",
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
      className="group relative flex h-full flex-col overflow-hidden rounded-[24px] bg-tsl-surface-elevated border border-tsl-surface-border/80 hover:border-tsl-blue/60 hover:bg-tsl-surface hover:shadow-md"
    >
      <div className="relative aspect-[5/4] w-full overflow-hidden bg-tsl-surface">
        <Image
          src={builder.avatarUrl}
          alt={builder.displayName}
          fill
          priority={priority}
          unoptimized
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover object-[center_28%]"
        />

        {order && (
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-tsl-black/80 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-tsl-white backdrop-blur-sm">
            <span className="h-1 w-1 rounded-full bg-tsl-blue" />
            {order}
          </span>
        )}

        <span
          className={`absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.16em] ${stageStyle}`}
        >
          <span className="h-1 w-1 rounded-full bg-current" />
          {builder.stage.toUpperCase()}
        </span>

        {builder.featured && (
          <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-tsl-black/80 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.16em] text-tsl-white backdrop-blur-sm">
            <ShieldCheck className="h-3 w-3 text-tsl-blue" />
            Verified
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="font-display text-[22px] font-bold uppercase leading-[1.05] tracking-[-0.02em] text-tsl-white group-hover:text-tsl-blue">
              {builder.displayName}
            </h3>

            <p className="mt-2 text-[10px] uppercase leading-relaxed tracking-[0.14em] text-tsl-grey">
              {builder.role} <span className="text-tsl-grey/40">at</span>{" "}
              <span className="text-tsl-blue">{builder.startupName}</span>
            </p>
          </div>

          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-tsl-white group-hover:bg-tsl-blue group-hover:text-tsl-black">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>

        <p className="mt-4 line-clamp-2 font-inter text-sm leading-relaxed text-tsl-white-soft/75">
          {builder.bio}
        </p>

        <div className="mt-auto pt-6">
          <div className="flex flex-wrap gap-1.5">
            {builder.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-white/[0.05] px-2.5 py-1 text-[9px] uppercase tracking-[0.12em] text-tsl-white-soft/80"
              >
                {skill}
              </span>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between gap-4 text-[9px] uppercase tracking-[0.14em] text-tsl-grey">
            <span className="flex min-w-0 items-center gap-1.5">
              <MapPin className="h-3 w-3 shrink-0 text-tsl-blue" />
              <span className="truncate">
                {builder.city ? `${builder.city}, ` : ""}
                {builder.country}
              </span>
            </span>
            <span className="shrink-0">Since {joinedYear}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
