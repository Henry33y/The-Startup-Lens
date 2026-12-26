// Shared SELECT list keeps list/detail/write returns identical. If a column is
// added here, every startup query still maps into the same frontend contract.
export const STARTUP_COLUMNS = `id, founder_uid, name, slug, tagline, description,
  problem, solution, category, stage, country, city, founder_ids, founders,
  logo_url, cover_image_url, metrics, needs_right_now, spotify_episode_url,
  audio_url, cheers_count, featured, status, website_url, source_url, created_at, updated_at`;
