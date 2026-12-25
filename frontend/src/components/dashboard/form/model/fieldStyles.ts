// Profile, startup, and build log forms share the same light section tokens,
// so keeping one set of class strings prevents the three panels from drifting
// apart as the page design evolves.
export const FIELD_LABEL_CLASS =
  "block text-xs font-semibold tracking-[-0.01em] text-tsl-grey";

export const FIELD_INPUT_CLASS =
  "min-h-11 w-full rounded-xl border border-tsl-grey/40 bg-tsl-black-soft px-4 py-3 font-inter text-base text-tsl-white placeholder:text-tsl-grey transition-colors focus:border-tsl-blue focus:outline-none focus:ring-2 focus:ring-tsl-blue/40 sm:text-sm";

export const PRIMARY_BUTTON_CLASS =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-tsl-blue px-6 py-3.5 font-display text-sm font-semibold tracking-[-0.01em] text-white transition-opacity hover:opacity-90 disabled:opacity-60";
