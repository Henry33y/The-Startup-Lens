import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Clock } from "lucide-react";
import ShareButton from "@/components/shared/ShareButton";
import { APP_URL } from "@/lib/site";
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
  const story = await fetchPublicStoryBySlug(slug);

  if (!story) {
    return {
      title: "Story Not Found | The Startup Lens",
    };
  }

  const title = `${story.title} | The Startup Lens`;

  return {
    title,
    alternates: { canonical: `/stories/${story.slug}` },
    description: story.excerpt,
    openGraph: {
      title,
      description: story.excerpt,
      url: `/stories/${story.slug}`,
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
  const story = await fetchPublicStoryBySlug(slug);

  if (!story) notFound();

  const publishedDate = new Date(story.createdAt).toLocaleDateString(
    "en-US",
    DATE_FORMAT
  );
  const paragraphs = story.content
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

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
      url: APP_URL,
    },
  };

  return (
    <main className="lens-theme-dark min-h-screen bg-tsl-black text-tsl-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <ReadingProgress />

      <div className="lens-page-shell lens-panel-light mx-auto w-full max-w-[1400px] px-6 pb-14 pt-32 sm:px-10 sm:pt-40 lg:px-16 xl:px-20">
        <article>
          <Reveal>
            <Link
              href="/stories"
              className="lens-btn lens-btn-secondary"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to all stories
            </Link>
          </Reveal>

          <Reveal delay={0.06}>
            <header className="mt-8 border-b border-tsl-dark-grey/60 pb-8">
              <div className="flex flex-wrap items-center gap-3 text-[10px] tracking-[0.01em]">
                <span className="lens-chip">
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

              <p className="lens-serif mt-6 max-w-3xl text-xl leading-relaxed text-tsl-white-soft sm:text-2xl">
                {story.excerpt}
              </p>
            </header>
          </Reveal>

          <Reveal delay={0.1}>
            {story.youtubeVideoId ? (
              <div className="mt-10 overflow-hidden rounded-[2rem] border border-tsl-dark-grey bg-[#0A0A0A] shadow-[0_28px_60px_-30px_rgba(2,20,38,0.55)]">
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
                  <span className="font-sans tracking-[0.01em] text-tsl-grey">
                    Episode playing &middot; Click sound icon in player to unmute
                  </span>
                  <a
                    href={`https://www.youtube.com/watch?v=${story.youtubeVideoId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-sans font-bold tracking-[0.01em] text-tsl-blue hover:underline"
                  >
                    <span>Watch on YouTube</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ) : (
              <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-[2rem] bg-[#12202F] shadow-[0_28px_60px_-30px_rgba(2,20,38,0.55)] sm:aspect-[16/8]">
                {story.coverImageUrl ? (
                <Image
                  src={story.coverImageUrl}
                  alt={story.title}
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 1280px) 100vw, 1200px"
                  className="object-cover"
                />
                ) : (
                  <div className="flex h-full items-center justify-center px-8 text-center font-display text-3xl font-semibold text-white">{story.title}</div>
                )}
              </div>
            )}
          </Reveal>
        </article>
      </div>

      <section className="lens-section-light py-16 sm:py-24">
        <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-3">
              <aside className="space-y-8 rounded-[1.75rem] border border-tsl-surface-border bg-tsl-surface-elevated p-6 lg:sticky lg:top-28">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.01em] text-tsl-blue">
                    Written by
                  </p>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-[#12202F] font-semibold text-white">
                      {story.author.avatarUrl ? (
                      <Image
                        src={story.author.avatarUrl}
                        alt={story.author.name}
                        fill
                        unoptimized
                        sizes="44px"
                        className="object-cover"
                      />
                      ) : (
                        <span aria-hidden="true">{story.author.name.split(" ").map((part) => part[0]).slice(0, 2).join("")}</span>
                      )}
                    </div>
                    <div>
                      <p className="lens-serif text-lg text-tsl-white">
                        {story.author.name}
                      </p>
                      <p className="text-[10px] tracking-[0.01em] text-tsl-grey">
                        {story.author.role}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="h-px w-full bg-tsl-surface-border" />

                <div className="space-y-5">
                  <div>
                    <p className="text-[10px] tracking-[0.01em] text-tsl-grey">
                      Published
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-tsl-white-soft">
                      {publishedDate}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] tracking-[0.01em] text-tsl-grey">
                      Reading time
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-tsl-white-soft">
                      {story.readingTime} minutes
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] tracking-[0.01em] text-tsl-grey">
                      Filed under
                    </p>
                    <p className="mt-1.5 text-sm font-semibold capitalize text-tsl-blue">
                      {story.category}
                    </p>
                  </div>
                </div>

                <div className="h-px w-full bg-tsl-surface-border" />

                <ShareButton title={story.title} text={story.excerpt} />
              </aside>
            </Reveal>

            <Reveal className="lg:col-span-9" delay={0.08}>
              <div className="max-w-3xl space-y-7 font-inter text-lg leading-relaxed text-tsl-white-soft">
                {paragraphs.length > 0 ? (
                  paragraphs.map((paragraph, index) => (
                    <p
                      key={index}
                      className={
                        index === 0
                          ? "text-xl font-medium text-tsl-white sm:text-2xl"
                          : undefined
                      }
                    >
                      {paragraph.split(/(\[[^\]]+\]\(https?:\/\/[^)]+\))/g).map((part, partIndex) => {
                        const match = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
                        return match ? (
                          <a key={partIndex} href={match[2]} target="_blank" rel="noopener noreferrer" className="text-tsl-blue underline underline-offset-4 hover:no-underline">
                            {match[1]}
                          </a>
                        ) : (
                          <span key={partIndex}>{part}</span>
                        );
                      })}
                    </p>
                  ))
                ) : (
                  <p className="text-tsl-grey">
                    This story does not have body content yet.
                  </p>
                )}

                <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-tsl-surface-border pt-6">
                  <Link
                    href="/stories"
                    className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.01em] text-tsl-grey transition-colors hover:text-tsl-blue"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    More stories from the build
                  </Link>
                  <Link
                    href="/signup"
                    className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.01em] text-tsl-blue transition-colors hover:underline"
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
