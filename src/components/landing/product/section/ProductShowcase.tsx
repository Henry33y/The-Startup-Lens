import Reveal from "@/components/landing/shared/Reveal";
import ShowcaseCopy from "@/components/landing/product/shared/ShowcaseCopy";
import BuilderProfileMockup from "@/components/landing/product/builder/components/BuilderProfileMockup";
import DiscoveryMockup from "@/components/landing/product/discovery/components/DiscoveryMockup";
import { BUILDER_COPY, DISCOVERY_COPY } from "@/components/landing/product/data/copy";

export default function ProductShowcase() {
  return (
    <section className="relative border-t border-tsl-dark-grey/60 py-8 sm:py-12">
      <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="grid gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:items-center lg:gap-20">
          <Reveal className="order-2 lg:order-1">
            <BuilderProfileMockup />
          </Reveal>
          <Reveal className="order-1 lg:order-2" delay={0.1}>
            <ShowcaseCopy {...BUILDER_COPY} />
          </Reveal>
        </div>

        <div className="grid gap-12 border-t border-tsl-dark-grey/60 py-16 sm:py-20 lg:grid-cols-2 lg:items-center lg:gap-20">
          <Reveal>
            <ShowcaseCopy {...DISCOVERY_COPY} />
          </Reveal>
          <Reveal delay={0.1}>
            <DiscoveryMockup />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
