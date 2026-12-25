import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/shared/motion/Reveal";

interface SectionHeadingAction {
  label: string;
  href: string;
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  action?: SectionHeadingAction;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  action,
}: SectionHeadingProps) {
  return (
    <Reveal>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="lens-eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-tsl-blue" />
            {eyebrow}
          </p>

          <h2 className="mt-2 font-inter text-3xl font-semibold tracking-[-0.04em] text-tsl-white sm:text-4xl">
            {title}
          </h2>

          {description && (
            <p className="mt-3 max-w-xl font-inter text-sm leading-relaxed text-tsl-white-soft/75 sm:text-base">
              {description}
            </p>
          )}
        </div>

        {action && (
          <Link
            href={action.href}
            className="lens-btn lens-btn-secondary group shrink-0"
          >
            {action.label}
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        )}
      </div>
    </Reveal>
  );
}
