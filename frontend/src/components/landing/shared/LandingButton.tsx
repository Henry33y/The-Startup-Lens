import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type LandingButtonVariant = "primary" | "secondary" | "ghost";

interface LandingButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: LandingButtonVariant;
  size?: "md" | "lg";
  withArrow?: boolean;
  className?: string;
}

// The primary pill stays white on both themes so it reads as the single most
// important action on the page. Cyan is a flat hover fill, never a glow.
const BASE_CLASSES =
  "group inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[-0.01em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tsl-blue/60 focus-visible:ring-offset-2 focus-visible:ring-offset-tsl-black";

const VARIANT_CLASSES: Record<LandingButtonVariant, string> = {
  primary: "bg-tsl-white text-tsl-black hover:bg-tsl-blue",
  secondary:
    "border border-tsl-dark-grey bg-tsl-surface text-tsl-white hover:border-tsl-blue/60",
  ghost: "text-tsl-white-soft hover:text-tsl-white",
};

const SIZE_CLASSES = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-sm sm:text-base",
};

export default function LandingButton({
  href,
  children,
  variant = "primary",
  size = "lg",
  withArrow = true,
  className,
}: LandingButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        BASE_CLASSES,
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      )}
    >
      <span>{children}</span>
      {withArrow && (
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </Link>
  );
}
