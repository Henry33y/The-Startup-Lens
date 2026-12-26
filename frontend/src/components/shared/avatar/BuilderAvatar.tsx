import Image from "next/image";
import { cn } from "@/lib/utils";

export function initialsFor(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("") || "B";
}

interface BuilderAvatarProps {
  name: string;
  avatarUrl?: string | null;
  className?: string;
  textClassName?: string;
  sizes?: string;
}

// Real uploaded photo when present; calm initials otherwise. Never a stock
// face standing in for a real builder.
export default function BuilderAvatar({ name, avatarUrl, className, textClassName, sizes = "96px" }: BuilderAvatarProps) {
  const url = avatarUrl?.trim();
  return (
    <span className={cn("relative block shrink-0 overflow-hidden rounded-full bg-[#12324A]", className)}>
      {url ? (
        <Image unoptimized src={url} alt={name} fill sizes={sizes} className="object-cover" />
      ) : (
        <span aria-label={name} className={cn("flex h-full w-full items-center justify-center font-semibold text-sky-100", textClassName)}>
          {initialsFor(name)}
        </span>
      )}
    </span>
  );
}
