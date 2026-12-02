import { Plus } from "lucide-react";
import type { FaqItemContent } from "@/components/landing/faq/data/faq-items";

interface FaqItemProps {
  item: FaqItemContent;
}

export default function FaqItem({ item }: FaqItemProps) {
  return (
    <details className="group border-b border-white/[0.08] py-5">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 [&::-webkit-details-marker]:hidden">
        <span className="font-inter text-base font-medium text-tsl-white sm:text-lg">
          {item.question}
        </span>
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 text-tsl-grey transition-all duration-300 group-open:rotate-45 group-open:border-tsl-blue/40 group-open:text-tsl-blue">
          <Plus className="h-3.5 w-3.5" />
        </span>
      </summary>
      <p className="mt-4 max-w-2xl font-inter text-sm leading-relaxed text-tsl-grey">
        {item.answer}
      </p>
    </details>
  );
}
