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

interface StartupDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default async function StartupDetailPage({
  params,
}: StartupDetailPageProps) {
  const { slug } = await params;
  const profile = getStartupProfile(slug);

  if (!profile) notFound();

  const story = profile.story;
  const related = getRelatedStartups(profile.slug);

  return (
    <main className="lens-theme-dark min-h-screen bg-tsl-black text-tsl-white">
      <div className="mx-auto w-full max-w-container space-y-14 px-6 pb-24 pt-32 sm:px-10 sm:pb-32 sm:pt-40 lg:px-16 xl:px-20">
        <StartupHero profile={profile} />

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

        {story && (
          <StartupCheer
            startupName={story.name}
            initialCheers={story.cheersCount}
          />
        )}

        <RelatedStartups startups={related} />
      </div>
    </main>
  );
}
