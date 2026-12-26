import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StartupHero from "@/components/startups/detail/hero/StartupHero";
import StartupStats from "@/components/startups/detail/stats/StartupStats";
import VentureSummary from "@/components/startups/detail/summary/VentureSummary";
import StartupFounders from "@/components/startups/detail/founders/StartupFounders";
import NeedsList from "@/components/startups/detail/needs/NeedsList";
import StartupCheer from "@/components/startups/detail/cheer/StartupCheer";
import RelatedStartups from "@/components/startups/detail/related/RelatedStartups";
import {
  getRelatedStartups,
  startupStats,
  toStartupProfile,
} from "@/components/startups/detail/model/startupProfile";
import {
  fetchPublicBuilders,
  fetchPublicStartupBySlug,
  fetchPublicStartups,
} from "@/lib/api/public";

interface StartupDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: StartupDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const live = await fetchPublicStartupBySlug(slug);

  if (!live) {
    return {
      title: "Startup Not Found | The Startup Lens",
    };
  }

  const title = `${live.name} — ${live.category} | The Startup Lens`;
  const description = live.tagline || live.description;
  const image = live.coverImageUrl;

  return {
    title,
    alternates: { canonical: `/startups/${live.slug}` },
    description,
    openGraph: {
      title,
      description,
      url: `/startups/${live.slug}`,
      siteName: "The Startup Lens",
      type: "website",
      images: image ? [{ url: image, alt: live.name }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [image] : undefined,
    },
  };
}

export default async function StartupDetailPage({
  params,
}: StartupDetailPageProps) {
  const { slug } = await params;
  const live = await fetchPublicStartupBySlug(slug);

  if (!live) notFound();

  const [allStartups, builders] = await Promise.all([
    fetchPublicStartups(),
    fetchPublicBuilders(),
  ]);

  const profile = toStartupProfile(live, builders);
  const related = getRelatedStartups(live, allStartups, builders);
  const stats = startupStats(live);
  const initialCheers = live.cheersCount ?? 0;

  return (
    <main className="lens-theme-dark min-h-screen bg-tsl-black text-tsl-white">
      <div className="lens-page-shell lens-panel-dark mx-auto w-full max-w-[1400px] px-6 pb-16 pt-32 sm:px-10 sm:pt-40 lg:px-16 xl:px-20">
        <StartupHero profile={profile} />
      </div>

      <div className="lens-section-light py-16 sm:py-20">
        <div className="mx-auto w-full max-w-container space-y-12 px-6 sm:px-10 lg:px-16 xl:px-20">
          {stats.length > 0 && <StartupStats stats={stats} />}

          <VentureSummary
            description={profile.description}
            problem={profile.problem}
            solution={profile.solution}
              websiteUrl={live.websiteUrl}
              sourceUrl={live.sourceUrl}
          />

          <StartupFounders founders={profile.founders} />

          {profile.needsRightNow.length > 0 && (
            <NeedsList
              startupName={profile.name}
              needs={profile.needsRightNow}
            />
          )}
        </div>
      </div>

      <div className="lens-page-shell lens-panel-dark mx-auto w-full max-w-[1400px] space-y-14 px-6 py-16 sm:px-10 sm:py-24 lg:px-16 xl:px-20">
        <StartupCheer
          startupId={live.id}
          startupName={profile.name}
          initialCheers={initialCheers}
        />

        <RelatedStartups startups={related} />
      </div>
    </main>
  );
}
