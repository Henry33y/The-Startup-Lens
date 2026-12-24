"use client";

import type { FormEvent } from "react";
import type { Category, Stage } from "@/types";
import {
  FIELD_INPUT_CLASS,
  FIELD_LABEL_CLASS,
  PRIMARY_BUTTON_CLASS,
} from "@/components/dashboard/form/model/fieldStyles";

interface StartupFormProps {
  name: string;
  tagline: string;
  category: Category;
  stage: Stage;
  problem: string;
  solution: string;
  saving: boolean;
  onNameChange: (value: string) => void;
  onTaglineChange: (value: string) => void;
  onCategoryChange: (value: Category) => void;
  onStageChange: (value: Stage) => void;
  onProblemChange: (value: string) => void;
  onSolutionChange: (value: string) => void;
  onSubmit: (event: FormEvent) => void;
}

const CATEGORIES: Category[] = [
  "AI",
  "Fintech",
  "Health",
  "Agriculture",
  "Climate",
  "EdTech",
  "E-Commerce",
];
const STAGES: Stage[] = ["Idea", "MVP", "Launched"];

// Submitted startups are staged for editorial review rather than published
// straight away, so the form keeps collecting the full problem and solution
// instead of only a display name and tagline.
const StartupForm = ({
  name,
  tagline,
  category,
  stage,
  problem,
  solution,
  saving,
  onNameChange,
  onTaglineChange,
  onCategoryChange,
  onStageChange,
  onProblemChange,
  onSolutionChange,
  onSubmit,
}: StartupFormProps) => {
  return (
    <form
      onSubmit={onSubmit}
      className="max-w-4xl space-y-6 rounded-[28px] border border-tsl-surface-border bg-tsl-surface p-6 sm:p-8 lg:p-10"
    >
      <div className="border-b border-tsl-surface-border pb-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-tsl-blue">
          Venture intake
        </p>
        <h2 className="mt-2 font-inter text-2xl font-semibold tracking-[-0.04em] text-tsl-white sm:text-3xl">
          Submit your startup
        </h2>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label className={FIELD_LABEL_CLASS} htmlFor="startup-name">
            Startup Name
          </label>
          <input
            id="startup-name"
            type="text"
            required
            value={name}
            onChange={(event) => onNameChange(event.target.value)}
            placeholder="e.g. Your startup name"
            className={FIELD_INPUT_CLASS}
          />
        </div>
        <div className="space-y-2">
          <label className={FIELD_LABEL_CLASS} htmlFor="startup-tagline">
            One-Line Pitch
          </label>
          <input
            id="startup-tagline"
            type="text"
            required
            value={tagline}
            onChange={(event) => onTaglineChange(event.target.value)}
            placeholder="Offline-first POS for market traders"
            className={FIELD_INPUT_CLASS}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label className={FIELD_LABEL_CLASS} htmlFor="startup-category">
            Sector
          </label>
          <select
            id="startup-category"
            value={category}
            onChange={(event) => onCategoryChange(event.target.value as Category)}
            className={FIELD_INPUT_CLASS}
          >
            {CATEGORIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <label className={FIELD_LABEL_CLASS} htmlFor="startup-stage">
            Stage
          </label>
          <select
            id="startup-stage"
            value={stage}
            onChange={(event) => onStageChange(event.target.value as Stage)}
            className={FIELD_INPUT_CLASS}
          >
            {STAGES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label className={FIELD_LABEL_CLASS} htmlFor="startup-problem">
          The Problem on the Ground
        </label>
        <textarea
          id="startup-problem"
          rows={3}
          required
          value={problem}
          onChange={(event) => onProblemChange(event.target.value)}
          placeholder="What everyday pain point are you solving?"
          className={FIELD_INPUT_CLASS}
        />
      </div>

      <div className="space-y-2">
        <label className={FIELD_LABEL_CLASS} htmlFor="startup-solution">
          Your Solution
        </label>
        <textarea
          id="startup-solution"
          rows={3}
          required
          value={solution}
          onChange={(event) => onSolutionChange(event.target.value)}
          placeholder="How does your product solve it?"
          className={FIELD_INPUT_CLASS}
        />
      </div>

      <button type="submit" disabled={saving} className={PRIMARY_BUTTON_CLASS}>
        {saving ? "Submitting..." : "Submit Startup"}
      </button>
    </form>
  );
};

export default StartupForm;
