"use client";

import type { FormEvent } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  BUILD_LOG_TYPES,
  type BuildLogType,
} from "@/components/dashboard/logs/model/buildLog";
import {
  FIELD_INPUT_CLASS,
  FIELD_LABEL_CLASS,
  PRIMARY_BUTTON_CLASS,
} from "@/components/dashboard/form/model/fieldStyles";

interface BuildLogFormProps {
  type: BuildLogType;
  title: string;
  description: string;
  saving: boolean;
  onTypeChange: (type: BuildLogType) => void;
  onTitleChange: (value: string) => void;
  onDescriptionChange: (value: string) => void;
  onSubmit: (event: FormEvent) => void;
}

// The form lives beside the timeline so builders can read recent entries while
// writing the next one without leaving the tab.
const BuildLogForm = ({
  type,
  title,
  description,
  saving,
  onTypeChange,
  onTitleChange,
  onDescriptionChange,
  onSubmit,
}: BuildLogFormProps) => {
  return (
    <form
      onSubmit={onSubmit}
      className="space-y-5 rounded-[28px] border border-tsl-surface-border bg-tsl-surface p-6 sm:p-8 lg:col-span-5"
    >
      <div className="border-b border-tsl-surface-border pb-5">
        <p className="text-xs font-semibold tracking-[-0.01em] text-tsl-blue">
          Build timeline
        </p>
        <h2 className="mt-2 font-inter text-2xl font-semibold tracking-[-0.04em] text-tsl-white">
          Post a build log
        </h2>
      </div>

      <div className="space-y-2">
        <span className={FIELD_LABEL_CLASS}>Update Type</span>
        <div className="grid grid-cols-3 gap-2">
          {BUILD_LOG_TYPES.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => onTypeChange(item)}
              className={cn(
                "min-h-11 rounded-full border px-3 py-2 text-xs font-medium tracking-[-0.01em] transition-colors",
                type === item
                  ? "border-tsl-blue bg-tsl-blue font-bold text-white"
                  : "border-tsl-surface-border bg-tsl-surface-elevated text-tsl-grey hover:border-tsl-blue"
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <label className={FIELD_LABEL_CLASS} htmlFor="log-title">
          Headline
        </label>
        <input
          id="log-title"
          type="text"
          required
          value={title}
          onChange={(event) => onTitleChange(event.target.value)}
          placeholder="e.g. Shipped offline sync for 20 market stalls"
          className={FIELD_INPUT_CLASS}
        />
      </div>

      <div className="space-y-2">
        <label className={FIELD_LABEL_CLASS} htmlFor="log-description">
          What happened &amp; what you learned
        </label>
        <textarea
          id="log-description"
          rows={4}
          required
          value={description}
          onChange={(event) => onDescriptionChange(event.target.value)}
          placeholder="Share real progress, blockers, or metrics..."
          className={FIELD_INPUT_CLASS}
        />
      </div>

      <button
        type="submit"
        disabled={saving}
        className={cn(PRIMARY_BUTTON_CLASS, "w-full")}
      >
        <Plus className="h-4 w-4" />
        <span>{saving ? "Posting..." : "Publish Build Log"}</span>
      </button>
    </form>
  );
};

export default BuildLogForm;
