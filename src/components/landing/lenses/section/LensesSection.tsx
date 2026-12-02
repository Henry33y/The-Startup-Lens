"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  DEFAULT_LENS_VIEW,
  LENS_VIEWS,
  type LensViewId,
} from "@/components/landing/lenses/data/lens-views";
import {
  TAB_TRANSITION_OFFSET,
  TAB_TRANSITION_SECONDS,
} from "@/components/landing/lenses/config/motion";
import LensTabs from "@/components/landing/lenses/tabs/LensTabs";
import StoryPanel from "@/components/landing/lenses/story/StoryPanel";
import BuildLogPanel from "@/components/landing/lenses/log/BuildLogPanel";
import FounderDropPanel from "@/components/landing/lenses/drop/FounderDropPanel";
import SectionIntro from "@/components/landing/shared/SectionIntro";

export default function LensesSection() {
  const [activeView, setActiveView] = useState<LensViewId>(DEFAULT_LENS_VIEW);

  const activeConfig =
    LENS_VIEWS.find((view) => view.id === activeView) ?? LENS_VIEWS[0];

  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-4">
            <SectionIntro
              eyebrow="The Lens"
              title={
                <>
                  One builder.
                  <br />
                  <span className="text-tsl-grey">Three ways to see them.</span>
                </>
              }
              description="Editorial, build logs, and founder drops, so you get the full picture instead of the polished version."
            />

            <LensTabs activeView={activeView} onSelect={setActiveView} />
          </div>

          <div className="lg:col-span-8">
            <div className="relative min-h-[540px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeView}
                  initial={{ opacity: 0, x: TAB_TRANSITION_OFFSET }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -TAB_TRANSITION_OFFSET }}
                  transition={{
                    duration: TAB_TRANSITION_SECONDS,
                    ease: "easeOut",
                  }}
                  role="tabpanel"
                  aria-label={activeConfig.label}
                >
                  {activeView === "story" && <StoryPanel />}
                  {activeView === "log" && <BuildLogPanel />}
                  {activeView === "drop" && <FounderDropPanel />}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
