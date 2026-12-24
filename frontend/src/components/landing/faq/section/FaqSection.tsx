import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionIntro from "@/components/landing/shared/SectionIntro";
import FaqItem from "@/components/landing/faq/components/FaqItem";
import { FAQ_ITEMS } from "@/components/landing/faq/data/faq-items";

export default function FaqSection() {
  return (
    <section className="lens-section-light relative border-t border-tsl-dark-grey py-24 sm:py-32">
      <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionIntro
              eyebrow="Support"
              title={
                <>
                  Frequently asked
                  <br />
                  <span className="lens-serif lens-highlight">questions.</span>
                </>
              }
              description="The short version of how the Lens works, who it is for, and how to get your work in front of the right people."
            />

            <Link
              href="/about"
              className="group mt-8 inline-flex items-center gap-2 text-xs font-medium tracking-[0.01em] text-tsl-grey transition-colors hover:text-tsl-white"
            >
              More about the Lens
              <ArrowUpRight className="h-4 w-4 text-tsl-blue transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="lg:col-span-8">
            {FAQ_ITEMS.map((item) => (
              <FaqItem key={item.question} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
