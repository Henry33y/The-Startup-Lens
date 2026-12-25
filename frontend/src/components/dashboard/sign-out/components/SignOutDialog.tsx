"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2, LogOut } from "lucide-react";

const BACKDROP_TRANSITION_SECONDS = 0.18;
const PANEL_TRANSITION_SECONDS = 0.22;
const PANEL_OFFSET_PX = 12;
const PANEL_START_SCALE = 0.96;

interface SignOutDialogProps {
  open: boolean;
  busy: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

// Signing out ends the session and returns to the public site, so keep it
// behind an explicit confirmation instead of firing on the first click.
const SignOutDialog = ({
  open,
  busy,
  onCancel,
  onConfirm,
}: SignOutDialogProps) => {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      // Escape dismisses the dialog, but not while logout is in flight because
      // the confirm handler is already closing the session.
      if (event.key === "Escape" && !busy) onCancel();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, busy, onCancel]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: BACKDROP_TRANSITION_SECONDS,
            ease: "easeOut",
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="sign-out-dialog-title"
          aria-describedby="sign-out-dialog-description"
          onClick={() => {
            if (!busy) onCancel();
          }}
        >
          <motion.div
            className="w-full max-w-md rounded-[2rem] border border-tsl-surface-border bg-tsl-surface p-6 shadow-2xl"
            initial={{ opacity: 0, y: PANEL_OFFSET_PX, scale: PANEL_START_SCALE }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: PANEL_OFFSET_PX, scale: PANEL_START_SCALE }}
            transition={{
              duration: PANEL_TRANSITION_SECONDS,
              ease: "easeOut",
            }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-500/10 text-red-500">
              <LogOut className="h-5 w-5" />
            </div>
            <h2
              id="sign-out-dialog-title"
              className="mt-4 font-display text-xl font-bold tracking-tight text-tsl-white"
            >
              Sign out?
            </h2>
            <p
              id="sign-out-dialog-description"
              className="mt-2 font-inter text-sm leading-relaxed text-tsl-grey"
            >
              You will need to sign in again to access your builder dashboard,
              profile, and startup workspace.
            </p>
            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={onCancel}
                disabled={busy}
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-tsl-surface-border px-5 py-2.5 font-sans text-sm font-medium tracking-[-0.01em] text-tsl-white transition-colors hover:border-tsl-blue hover:text-tsl-blue disabled:opacity-60"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={onConfirm}
                disabled={busy}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-red-600 px-5 py-2.5 font-sans text-sm font-medium tracking-[-0.01em] text-white transition-colors hover:bg-red-700 disabled:opacity-60"
              >
                {busy ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <LogOut className="h-3.5 w-3.5" />
                )}
                <span>{busy ? "Signing out..." : "Sign out"}</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SignOutDialog;
