import SectionHeading from "@/components/shared/section-heading/SectionHeading";
import Reveal from "@/components/shared/motion/Reveal";
import NotStatement from "@/components/about/sections/not/NotStatement";

const NOT_ITEMS = [
  "A media team.",
  "A news outlet.",
  "A highlight reel.",
  "Another social feed.",
];

const REVEAL_DELAY_SECONDS = 0.06;

export default function WhatWereNot() {
  return (
    <section className="relative bg-tsl-black-soft py-20 sm:py-28">
      <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <SectionHeading
          eyebrow="What we're not"
          title="Not another feed."
          description="Our perspective is defined as much by what we deliberately reject as what we choose to champion."
        />

        <div className="mt-12 space-y-6 sm:space-y-8">
          {NOT_ITEMS.map((item, index) => (
            <Reveal key={item} delay={index * REVEAL_DELAY_SECONDS}>
              <NotStatement>{item}</NotStatement>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
