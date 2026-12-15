import SectionIntro from "@/components/landing/shared/SectionIntro";
import LandingButton from "@/components/landing/shared/LandingButton";
import CheckList from "@/components/landing/shared/lists/CheckList";
import type { ProductCopy } from "@/components/landing/product/data/copy";

export default function ShowcaseCopy({
  eyebrow,
  title,
  titleMuted,
  description,
  bullets,
  ctaLabel,
  ctaHref,
}: ProductCopy) {
  return (
    <div>
      <SectionIntro
        eyebrow={eyebrow}
        title={
          <>
            {title}
            <br />
            <span className="text-tsl-grey">{titleMuted}</span>
          </>
        }
        description={description}
      />

      <CheckList items={bullets} />

      <div className="mt-8">
        <LandingButton href={ctaHref}>{ctaLabel}</LandingButton>
      </div>
    </div>
  );
}
