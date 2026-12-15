"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import SectionHeading from "@/components/shared/section-heading/SectionHeading";
import Reveal from "@/components/shared/motion/Reveal";

const STEPS = [
  {
    number: "01",
    title: "Discover",
    description:
      "We find the builders, startups and ideas worth paying attention to.",
  },
  {
    number: "02",
    title: "Document",
    description:
      "We tell the story behind the work: the progress, experiments, setbacks and milestones.",
  },
  {
    number: "03",
    title: "Connect",
    description:
      "We create a place where builders and the people around them can find each other.",
  },
  {
    number: "04",
    title: "Amplify",
    description:
      "We help promising people and ideas reach a wider audience.",
  },
];

const REVEAL_DELAY_SECONDS = 0.05;

export default function HowWeOperate() {
  const reduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 60%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section className="relative bg-tsl-black-soft py-20 sm:py-28">
      <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <SectionHeading
          eyebrow="How we operate"
          title="Four moves, repeated."
          description="A deliberate editorial and discovery loop for early-stage momentum."
        />

        <div ref={containerRef} className="relative mt-12 max-w-3xl">
          <div className="absolute bottom-2 left-[7px] top-2 w-px bg-tsl-dark-grey/60" />
          <motion.div
            style={{ scaleY: reduceMotion ? 1 : scaleY }}
            className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-tsl-blue"
          />

          <div className="space-y-12 sm:space-y-16">
            {STEPS.map((step, index) => (
              <Reveal key={step.number} delay={index * REVEAL_DELAY_SECONDS}>
                <div className="relative pl-10">
                  <span className="absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full bg-tsl-blue" />

                  <p className="font-mono text-[10px] font-semibold tracking-[0.2em] text-tsl-blue">
                    {step.number}
                  </p>

                  <h3 className="mt-2 font-display text-2xl font-bold uppercase leading-[1.05] tracking-[-0.02em] text-tsl-white sm:text-3xl">
                    {step.title}
                  </h3>

                  <p className="mt-2 max-w-xl font-inter text-sm leading-relaxed text-tsl-white-soft/75 sm:text-base">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
