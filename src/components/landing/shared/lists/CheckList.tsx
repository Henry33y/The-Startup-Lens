import { Check } from "lucide-react";

interface CheckListProps {
  items: string[];
}

export default function CheckList({ items }: CheckListProps) {
  return (
    <ul className="mt-7 space-y-3">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-3 font-inter text-sm leading-relaxed text-tsl-white-soft/75"
        >
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-tsl-blue/20 bg-tsl-blue/[0.07]">
            <Check className="h-3 w-3 text-tsl-blue" />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
