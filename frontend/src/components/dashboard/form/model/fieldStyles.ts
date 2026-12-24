// Profile, startup, and build log forms share the same light section tokens,
// so keeping one set of class strings prevents the three panels from drifting
// apart as the page design evolves.
export const FIELD_LABEL_CLASS =
  "block text-[10px] font-semibold uppercase tracking-[0.18em] text-tsl-grey";

export const FIELD_INPUT_CLASS =
  "w-full rounded-xl border border-tsl-surface-border bg-tsl-black-soft px-4 py-3 font-inter text-sm text-tsl-white placeholder:text-tsl-grey/60 transition-colors focus:border-tsl-blue focus:outline-none";

export const PRIMARY_BUTTON_CLASS =
  "inline-flex items-center justify-center gap-2 rounded-full bg-tsl-blue px-6 py-3.5 font-display text-[10px] font-bold uppercase tracking-[0.18em] text-white transition-opacity hover:opacity-90 disabled:opacity-60";
