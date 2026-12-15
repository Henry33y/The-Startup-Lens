export interface YouTubeEpisode {
  id: string;
  title: string;
  publishedAt: string;
  thumbnailUrl: string;
  watchUrl: string;
}

export const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@thestartuplens2";
const YOUTUBE_HANDLE = "@thestartuplens2";

function extractTag(block: string, tag: string): string {
  const match = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`));
  return match ? match[1].trim() : "";
}

async function resolveChannelId(): Promise<string | null> {
  const envChannelId = process.env.NEXT_PUBLIC_YOUTUBE_CHANNEL_ID?.trim();
  if (envChannelId) return envChannelId;

  try {
    const res = await fetch(`https://www.youtube.com/${YOUTUBE_HANDLE}`, {
      next: { revalidate: 86400 },
    });
    if (!res.ok) return null;
    const html = await res.text();
    const match =
      html.match(/"channelId":"(UC[a-zA-Z0-9_-]{20,})"/) ||
      html.match(/"externalId":"(UC[a-zA-Z0-9_-]{20,})"/) ||
      html.match(/youtube\.com\/channel\/(UC[a-zA-Z0-9_-]{20,})/);
    return match ? match[1] : null;
  } catch {
    return null;
  }
}

export async function getLatestYouTubeEpisodes(
  limit = 6
): Promise<YouTubeEpisode[]> {
  const channelId = await resolveChannelId();
  if (!channelId) return [];

  try {
    const res = await fetch(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(channelId)}`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return [];

    const xml = await res.text();
    const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) ?? [];

    return entries.slice(0, limit).map((entry) => {
      const videoId = extractTag(entry, "yt:videoId");
      const rawTitle = extractTag(entry, "title")
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&#39;/g, "'")
        .replace(/&quot;/g, '"');
      const publishedAt = extractTag(entry, "published");

      return {
        id: videoId,
        title: rawTitle,
        publishedAt,
        thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
        watchUrl: `https://www.youtube.com/watch?v=${videoId}`,
      };
    });
  } catch {
    return [];
  }
}
