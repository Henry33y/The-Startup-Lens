"use client";

import React, { useEffect, useRef } from "react";
import { ViewTransition } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Logo from "@/components/shared/Logo";

interface AuthSplitLayoutProps {
  children: React.ReactNode;
  mode: "login" | "signup";
}

const HUB_LABELS = ["Accra", "Nairobi", "Lagos", "Cape Town", "Kigali"];

const FULL_CLIP = "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)";
const PANEL_CLIP = "polygon(0% 0%, 58% 0%, 42% 100%, 0% 100%)";
const MIRRORED_PANEL_CLIP = "polygon(42% 0%, 100% 0%, 100% 100%, 58% 100%)";
const CAP_CLIP = "polygon(0% 0%, 100% 0%, 100% 92%, 0% 100%)";
const PANEL_REVEAL_SECONDS = 1.05;
const CONTENT_DELAY_SECONDS = 0.18;
const CARD_DELAY_SECONDS = 0.28;
const CONTENT_RISE_PX = 18;
const CARD_RISE_PX = 26;
const CONTENT_DURATION_SECONDS = 0.7;
const CARD_DURATION_SECONDS = 0.8;
const EASE = [0.16, 1, 0.3, 1] as const;

// The intro sweep is a first-load moment only. Route changes hand the motion
// over to the browser's view transition, which morphs the card and copy across
// the diagonal instead of replaying an entrance on top of it.
let hasPlayedAuthIntro = false;

export default function AuthSplitLayout({ children, mode }: AuthSplitLayoutProps) {
  const isSignup = mode === "signup";
  const reduceMotion = useReducedMotion();
  const playedIntroRef = useRef(hasPlayedAuthIntro);
  const animateIntro = !reduceMotion && !playedIntroRef.current;

  useEffect(() => {
    hasPlayedAuthIntro = true;
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-tsl-black text-tsl-white">
      <motion.div
        className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(720px_420px_at_12%_0%,rgba(186,230,253,0.72),transparent_68%),linear-gradient(145deg,#F8F2E7_0%,#F3EFE4_46%,#E6F2FA_100%)] md:block"
        style={{
          clipPath: isSignup ? MIRRORED_PANEL_CLIP : PANEL_CLIP,
        }}
        aria-hidden="true"
        initial={animateIntro ? { clipPath: FULL_CLIP } : false}
        animate={{
          clipPath: isSignup ? MIRRORED_PANEL_CLIP : PANEL_CLIP,
        }}
        transition={{ duration: PANEL_REVEAL_SECONDS, ease: EASE }}
      />
      <div className="relative z-10 min-h-screen md:grid md:grid-cols-2">
        <section
          className={`relative flex flex-col justify-between px-6 pb-16 pt-32 sm:px-10 md:min-h-screen md:px-12 md:pb-12 md:pt-36 lg:px-16 ${
            isSignup ? "md:order-2" : "md:order-1"
          }`}
        >
          <motion.div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(720px_420px_at_12%_0%,rgba(186,230,253,0.72),transparent_68%),linear-gradient(145deg,#F8F2E7_0%,#F3EFE4_46%,#E6F2FA_100%)] md:hidden"
            aria-hidden="true"
            initial={animateIntro ? { clipPath: FULL_CLIP } : false}
            animate={{ clipPath: CAP_CLIP }}
            transition={{ duration: PANEL_REVEAL_SECONDS, ease: EASE }}
          />
          <ViewTransition name="auth-copy" share="morph" default="none">
            <motion.div
              className="relative z-10"
              initial={
                animateIntro
                  ? { opacity: 0, y: CONTENT_RISE_PX }
                  : false
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: CONTENT_DURATION_SECONDS,
                delay: CONTENT_DELAY_SECONDS,
                ease: EASE,
              }}
            >
              <Logo variant="dark" size="header" className="mb-10" />

              <span className="mt-10 flex w-fit items-center gap-2 rounded-full border border-[#0277B6]/35 bg-[#0277B6]/10 px-4 py-1.5 font-sans text-sm font-semibold text-[#0277B6]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0277B6]" />
                {isSignup ? "Builder access" : "Member access"}
              </span>

              <h1 className="mt-8 max-w-xl font-sans text-[clamp(2.7rem,5.6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-[#12202F]">
                {isSignup ? (
                  <>
                    Put your
                    <br />
                    build on
                    <br />
                    <span className="lens-serif lens-highlight">the record.</span>
                  </>
                ) : (
                  <>
                    Sign in
                    <br />
                    to the <span className="lens-serif lens-highlight">lens.</span>
                  </>
                )}
              </h1>

              <p className="mt-6 max-w-sm font-inter text-sm leading-relaxed text-[#3D5064] sm:text-base">
                {isSignup
                  ? "Create a profile, document the work, and get discovered while you are still building."
                  : "Pick up your radar, your signals, and the builders you were following."}
              </p>
            </motion.div>
          </ViewTransition>

          <motion.div
            className="mt-16 hidden md:mt-0 md:block"
            initial={
              animateIntro ? { opacity: 0, y: CONTENT_RISE_PX } : false
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: CONTENT_DURATION_SECONDS,
              delay: CONTENT_DELAY_SECONDS + 0.12,
              ease: EASE,
            }}
          >
            <div className="flex flex-wrap items-center gap-2">
              {HUB_LABELS.map((hub) => (
                <span key={hub} className="inline-flex min-h-8 items-center rounded-full border border-[#E4DAC6] bg-white/70 px-3.5 py-1 font-sans text-xs font-semibold text-[#12202F]">{hub}</span>
              ))}
            </div>
            <p className="mt-5 font-sans text-xs text-[#3D5064]">
              © {new Date().getFullYear()} The Startup Lens · Built for African
              builders
            </p>
          </motion.div>
        </section>

        <section
          className={`relative z-10 flex items-start justify-center px-4 pb-20 md:items-center md:px-8 md:py-16 lg:px-12 ${
            isSignup ? "md:order-1" : "md:order-2"
          }`}
        >
          <ViewTransition name="auth-form" share="morph" default="none">
            <motion.div
              className="-mt-16 w-full max-w-md rounded-[2rem] border border-white/10 bg-tsl-surface p-6 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.75)] sm:p-8 md:mt-0"
              initial={animateIntro ? { opacity: 0, y: CARD_RISE_PX } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: CARD_DURATION_SECONDS,
                delay: CARD_DELAY_SECONDS,
                ease: EASE,
              }}
            >
              {children}
            </motion.div>
          </ViewTransition>
        </section>
      </div>
    </div>
  );
}
