import { cn } from "@/lib/utils";

interface HighlightTextProps {
  children: React.ReactNode;
  className?: string;
}

export default function HighlightText({
  children,
  className,
}: HighlightTextProps) {
  return (
    <span
      className={cn(
        "lens-serif lens-highlight",
        className
      )}
    >
      {children}
    </span>
  );
}
