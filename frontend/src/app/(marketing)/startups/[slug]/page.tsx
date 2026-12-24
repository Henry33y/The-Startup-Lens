import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StartupHero from "@/components/startups/detail/hero/StartupHero";
import StartupStats from "@/components/startups/detail/stats/StartupStats";
import EverydayReality from "@/components/startups/detail/reality/EverydayReality";
import VentureSummary from "@/components/startups/detail/summary/VentureSummary";
import Backstory from "@/components/startups/detail/backstory/Backstory";
import VoiceDispatch from "@/components/startups/detail/voice/VoiceDispatch";
import StartupFounders from "@/components/startups/detail/founders/StartupFounders";
import NeedsList from "@/components/startups/detail/needs/NeedsList";
import StartupCheer from "@/components/startups/detail/cheer/StartupCheer";
import RelatedStartups from "@/components/startups/detail/related/RelatedStartups";
import {
  getRelatedStartups,
  getStartupProfile,
} from "@/components/startups/detail/model/startupProfile";
import { fetchPublicStartupBySlug } from "@/lib/api/public";

interface StartupDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: StartupDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const live = await fetchPublicStartupBySlug(slug);
  const profile = live
    ? {
        name: live.name,
        slug: live.slug,
        category: live.category,
        tagline: live.tagline,
        description: live.description,
        coverImageUrl: live.coverImageUrl,
      }
    : getStartupProfile(slug);

  if (!profile) {
    return {
      title: "Startup Not Found | The Startup Lens",
    };
  }

  const title = `${profile.name} — ${profile.category} | The Startup Lens`;
  const description = profile.tagline || profile.description;
  const image = profile.coverImageUrl;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://thestartuplens.com/startups/${profile.slug}`,
      siteName: "The Startup Lens",
      type: "website",
      images: image ? [{ url: image, alt: profile.name }] : undefined,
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
  const [live, fallbackProfile] = await Promise.all([
    fetchPublicStartupBySlug(slug),
    Promise.resolve(getStartupProfile(slug)),
  ]);

  if (!live && !fallbackProfile) notFound();

  const profile = fallbackProfile
    ? {
        ...fallbackProfile,
        ...(live
          ? {
              name: live.name,
              tagline: live.tagline,
              description: live.description,
              problem: live.problem,
              solution: live.solution,
              coverImageUrl: live.coverImageUrl || fallbackProfile.coverImageUrl,
            }
          : {}),
      }
    : {
        id: live!.id,
        name: live!.name,
        slug: live!.slug,
        tagline: live!.tagline,
        description: live!.description,
        problem: live!.problem,
        solution: live!.solution,
        category: live!.category,
        stage: live!.stage,
        country: live!.country,
        city: live!.city || "",
        countryFlag: "",
        coverImageUrl:
          live!.coverImageUrl ||
          "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&q=80&w=1200",
        founders: live!.founders.map((f) => ({
          name: f.name,
          role: f.role,
          avatarUrl: f.avatarUrl,
        })),
        createdAt: live!.createdAt,
        story: undefined,
      };

  const story = profile.story;
  const related = getRelatedStartups(profile.slug);
  const initialCheers = live?.cheersCount ?? story?.cheersCount ?? 0;

  return (
    <main className="lens-theme-dark min-h-screen bg-tsl-black text-tsl-white">
      <div className="lens-page-shell lens-panel-dark mx-auto w-full max-w-[1400px] px-6 pb-16 pt-32 sm:px-10 sm:pt-40 lg:px-16 xl:px-20">
        <StartupHero profile={profile} />
      </div>

      <div className="lens-section-light py-16 sm:py-20">
        <div className="mx-auto w-full max-w-container space-y-12 px-6 sm:px-10 lg:px-16 xl:px-20">
          {story?.stats && story.stats.length > 0 && (
            <StartupStats stats={story.stats} />
          )}

          {story && <EverydayReality reality={story.everydayReality} />}

          <VentureSummary
            description={profile.description}
            problem={profile.problem}
            solution={profile.solution}
          />

          {story && (
            <Backstory
              title={story.backstory.title}
              paragraphs={story.backstory.paragraphs}
            />
          )}

          {story && (
            <VoiceDispatch clip={story.voiceNote} startupName={story.name} />
          )}

          <StartupFounders founders={profile.founders} />

          {story && (
            <NeedsList
              startupName={story.name}
              needs={story.needsRightNow}
            />
          )}
        </div>
      </div>

      <div className="lens-page-shell lens-panel-dark mx-auto w-full max-w-[1400px] space-y-14 px-6 py-16 sm:px-10 sm:py-24 lg:px-16 xl:px-20">
        {(live || story) && (
          <StartupCheer
            startupId={live?.id}
            startupName={profile.name}
            initialCheers={initialCheers}
          />
        )}

        <RelatedStartups startups={related} />
      </div>
    </main>
  );
}
