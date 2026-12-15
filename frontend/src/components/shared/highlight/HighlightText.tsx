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
        "rounded-[0.16em] bg-tsl-blue px-[0.14em] pb-[0.02em] text-tsl-black [-webkit-box-decoration-break:clone] [box-decoration-break:clone]",
        className
      )}
    >
      {children}
    </span>
  );
}
