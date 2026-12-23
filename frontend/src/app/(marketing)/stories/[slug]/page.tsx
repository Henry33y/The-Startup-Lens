import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Clock, Share2 } from "lucide-react";
import { DEMO_STORIES } from "@/data/demo/stories";
import { fetchPublicStoryBySlug } from "@/lib/api/public";
import Reveal from "@/components/shared/motion/Reveal";
import ReadingProgress from "@/components/stories/detail/progress/ReadingProgress";

interface StoryDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: StoryDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const story =
    (await fetchPublicStoryBySlug(slug)) ||
    DEMO_STORIES.find((item) => item.slug === slug) ||
    DEMO_STORIES[0];
  const title = `${story.title} | The Startup Lens`;

  return {
    title,
    description: story.excerpt,
    openGraph: {
      title,
      description: story.excerpt,
      url: `https://thestartuplens.com/stories/${story.slug}`,
      siteName: "The Startup Lens",
      type: "article",
      images: story.coverImageUrl
        ? [{ url: story.coverImageUrl, alt: story.title }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: story.excerpt,
      images: story.coverImageUrl ? [story.coverImageUrl] : undefined,
    },
  };
}

const DATE_FORMAT: Intl.DateTimeFormatOptions = {
  day: "numeric",
  month: "short",
  year: "numeric",
};

export default async function StoryDetailPage({ params }: StoryDetailPageProps) {
  const { slug } = await params;
  const story =
    (await fetchPublicStoryBySlug(slug)) ||
    DEMO_STORIES.find((item) => item.slug === slug) ||
    DEMO_STORIES[0];
  const publishedDate = new Date(story.createdAt).toLocaleDateString(
    "en-US",
    DATE_FORMAT
  );

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: story.title,
    description: story.excerpt,
    image: story.coverImageUrl,
    datePublished: story.createdAt,
    dateModified: story.updatedAt || story.createdAt,
    author: {
      "@type": "Person",
      name: story.author.name,
    },
    publisher: {
      "@type": "Organization",
      name: "The Startup Lens",
      url: "https://thestartuplens.com",
    },
  };

  return (
    <main className="lens-theme-dark min-h-screen bg-tsl-black text-tsl-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <ReadingProgress />

      <div className="mx-auto w-full max-w-container px-6 pb-14 pt-32 sm:px-10 sm:pt-40 lg:px-16 xl:px-20">
        <article>
          <Reveal>
            <Link
              href="/stories"
              className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-tsl-grey transition-colors hover:text-tsl-blue"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to all stories
            </Link>
          </Reveal>

          <Reveal delay={0.06}>
            <header className="mt-8 border-b border-tsl-dark-grey/60 pb-8">
              <div className="flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-[0.18em]">
                <span className="bg-tsl-blue px-2.5 py-1 font-medium text-tsl-black">
                  {story.category} diary
                </span>
                <span className="flex items-center gap-1.5 text-tsl-blue">
                  <Clock className="h-3 w-3" />
                  {story.readingTime} min read
                </span>
                <span className="text-tsl-grey">{publishedDate}</span>
              </div>

              <h1 className="mt-6 max-w-5xl font-inter text-[clamp(2.2rem,4.8vw,4.4rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-tsl-white">
                {story.title}
              </h1>

              <p className="mt-6 max-w-3xl font-inter text-lg leading-relaxed text-tsl-white-soft/75 sm:text-xl">
                {story.excerpt}
              </p>
            </header>
          </Reveal>

          <Reveal delay={0.1}>
            {story.youtubeVideoId ? (
              <div className="mt-10 overflow-hidden rounded-[28px] border border-tsl-dark-grey bg-[#0A0A0A] shadow-2xl">
                <div className="relative aspect-video w-full bg-black">
                  <iframe
                    src={`https://www.youtube.com/embed/${story.youtubeVideoId}?autoplay=1&mute=1&rel=0&modestbranding=1`}
                    title={story.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-tsl-dark-grey/60 px-6 py-3.5 text-xs">
                  <span className="font-mono uppercase tracking-wider text-tsl-grey">
                    Episode playing &middot; Click sound icon in player to unmute
                  </span>
                  <a
                    href={`https://www.youtube.com/watch?v=${story.youtubeVideoId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono font-bold uppercase tracking-wider text-tsl-blue hover:underline"
                  >
                    <span>Watch on YouTube</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ) : (
              <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-[28px] bg-tsl-surface sm:aspect-[16/8]">
                <Image
                  src={story.coverImageUrl}
                  alt={story.title}
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 1280px) 100vw, 1200px"
                  className="object-cover"
                />
              </div>
            )}
          </Reveal>
        </article>
      </div>

      <section className="lens-section-light py-16 sm:py-24">
        <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-3">
              <aside className="space-y-8 rounded-[24px] border border-tsl-surface-border bg-tsl-surface-elevated p-6 lg:sticky lg:top-28">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-tsl-blue">
                    Written by
                  </p>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="relative h-11 w-11 overflow-hidden rounded-full">
                      <Image
                        src={story.author.avatarUrl}
                        alt={story.author.name}
                        fill
                        unoptimized
                        sizes="44px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-tsl-white">
                        {story.author.name}
                      </p>
                      <p className="text-[10px] uppercase tracking-[0.14em] text-tsl-grey">
                        {story.author.role}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="h-px w-full bg-tsl-surface-border" />

                <div className="space-y-5">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-tsl-grey">
                      Published
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-tsl-white-soft">
                      {publishedDate}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-tsl-grey">
                      Reading time
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-tsl-white-soft">
                      {story.readingTime} minutes
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-tsl-grey">
                      Filed under
                    </p>
                    <p className="mt-1.5 text-sm font-semibold capitalize text-tsl-blue">
                      {story.category}
                    </p>
                  </div>
                </div>

                <div className="h-px w-full bg-tsl-surface-border" />

                <button
                  type="button"
                  aria-label="Share this story"
                  className="flex min-h-11 w-full items-center justify-between rounded-full border border-tsl-surface-border bg-tsl-surface px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-tsl-white transition-colors hover:border-tsl-blue hover:text-tsl-blue"
                >
                  Share story
                  <Share2 className="h-3.5 w-3.5" />
                </button>
              </aside>
            </Reveal>

            <Reveal className="lg:col-span-9" delay={0.08}>
              <div className="max-w-3xl space-y-7 font-inter text-lg leading-relaxed text-tsl-white-soft">
                <p className="text-xl font-medium text-tsl-white sm:text-2xl">
                  Across Africa&apos;s leading technology capitals&mdash;Lagos,
                  Nairobi, Accra, and Cape Town&mdash;a fundamental
                  transformation is taking place. Founders are shifting away
                  from chasing vanity benchmarks and focusing heavily on product
                  validation.
                </p>

                <p>
                  When building for fragmented markets with variable connectivity
                  and low consumer disposable income, traditional Silicon Valley
                  playbook assumptions frequently fail. High customer acquisition
                  costs paired with weak unit economics can drain seed rounds
                  before product-market fit is achieved.
                </p>

                <blockquote className="my-10 border-l-4 border-tsl-blue pl-6 font-display text-2xl uppercase leading-snug tracking-[-0.01em] text-tsl-white sm:text-3xl">
                  &ldquo;Building in public is not about vanity metrics; it is
                  about building trust with your users and partners before you
                  ever ask for capital.&rdquo;
                </blockquote>

                <p>
                  As ecosystems mature, the signal-to-noise ratio matters more
                  than ever. The Startup Lens continues to document these
                  journeys in real-time.
                </p>

                <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-tsl-surface-border pt-6">
                  <Link
                    href="/stories"
                    className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-tsl-grey transition-colors hover:text-tsl-blue"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    More stories from the build
                  </Link>
                  <Link
                    href="/signup"
                    className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-tsl-blue transition-colors hover:underline"
                  >
                    Document your build
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
