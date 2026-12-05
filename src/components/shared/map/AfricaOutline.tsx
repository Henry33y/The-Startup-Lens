import Image from "next/image";
import { cn } from "@/lib/utils";

interface AfricaOutlineProps {
  className?: string;
}

// The source file is a raster silhouette wrapped in an SVG viewBox, so the
// invert filter is what turns the black artwork into a faint light shape on
// the dark radar panel.
export default function AfricaOutline({ className }: AfricaOutlineProps) {
  return (
    <Image
      src="/africa_outline.svg"
      alt=""
      aria-hidden="true"
      fill
      priority
      unoptimized
      sizes="(max-width: 768px) 80vw, 460px"
      className={cn("object-contain invert opacity-[0.14]", className)}
    />
  );
}
