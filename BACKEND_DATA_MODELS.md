# The Startup Lens — Backend Data Models & API Spec

This document specifies every data model, field, enum, relationship, and endpoint required for **The Startup Lens** custom backend, matching the exact shapes expected by the Next.js frontend (`src/types/index.ts` and `src/lib/firebase/builders.ts`).

---

## 1. Shared Enums

```ts
type Stage = "Idea" | "MVP" | "Launched";

type Category =
  | "AI"
  | "Fintech"
  | "Health"
  | "Agriculture"
  | "Climate"
  | "EdTech"
  | "E-Commerce";

type StoryCategory = "founder" | "startup" | "ecosystem" | "insight";

type JourneyType = "milestone" | "update" | "launch";

type LookingForTag =
  | "Co-founder"
  | "Feedback"
  | "Beta Testers"
  | "Technical Collaborator"
  | "Early Users"
  | "Design Partner";
```

---

## 2. Core Models

### 2.1 `User` (Authentication)
| Field | Type | Required | Notes |
| :--- | :--- | :--- | :--- |
| `id` (`uid`) | `string` (UUID) | Yes | Primary user ID |
| `email` | `string` | Yes | Unique, lowercase |
| `passwordHash` | `string` | Nullable | Null if OAuth (Google) |
| `displayName` | `string` | Yes | Full name |
| `provider` | `"email" \| "google"` | Yes | Auth method |
| `role` | `"builder" \| "admin"` | Yes | Default `"builder"` |
| `createdAt` | `ISO 8601 string` | Yes | |

---

### 2.2 `Builder` (Public Profile + Onboarding)
| Field | Type | Required | Notes |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | Primary key |
| `userId` | `string` | Yes | FK -> `User.id` |
| `username` | `string` | Yes | Unique, URL-safe (`/builders/[username]`) |
| `displayName` | `string` | Yes | |
| `role` | `string` | Yes | e.g. `"Founder & CTO"` |
| `bio` | `string` | Yes | 1–2 sentences |
| `country` | `string` | Yes | e.g. `"Ghana"` |
| `city` | `string` | No | e.g. `"Accra"` |
| `avatarUrl` | `string` | Yes | Profile image URL |
| `skills` | `string[]` | Yes | e.g. `["IoT Hardware", "AI / ML"]` |
| `lookingFor` | `LookingForTag[]` | Yes | Used for peer matching |
| `startupName` | `string` | Yes | Primary venture name |
| `startupIds` | `string[]` | Yes | FK[] -> `Startup.id` |
| `stage` | `Stage` | Yes | `"Idea" \| "MVP" \| "Launched"` |
| `featured` | `boolean` | Yes | Default `false` (verified badge) |
| `badges` | `string[]` | No | e.g. `["Verified Builder", "3+ Build Logs"]` |
| `createdAt` | `ISO 8601 string` | Yes | |
| `updatedAt` | `ISO 8601 string` | Yes | |

---

### 2.3 `Startup` (Directory & Detail Pages)
| Field | Type | Required | Notes |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | Primary key |
| `founderUid` | `string` | Yes | FK -> `User.id` (creator) |
| `name` | `string` | Yes | e.g. `"KudoPOS"` |
| `slug` | `string` | Yes | Unique, URL-safe (`/startups/[slug]`) |
| `tagline` | `string` | Yes | One-line pitch |
| `description` | `string` | Yes | Full venture overview |
| `problem` | `string` | Yes | Ground-level problem |
| `solution` | `string` | Yes | How the product solves it |
| `category` | `Category` | Yes | Sector |
| `stage` | `Stage` | Yes | |
| `country` | `string` | Yes | |
| `city` | `string` | No | |
| `founderIds` | `string[]` | Yes | FK[] -> `Builder.id` |
| `founders` | `Array<{ name: string; role: string; avatarUrl: string }>` | Yes | Embedded or joined |
| `logoUrl` | `string` | No | |
| `coverImageUrl` | `string` | No | Hero / card image |
| `metrics` | `Record<string, string>` | No | `{ mrr?, growth?, users? }` |
| `needsRightNow` | `string[]` | No | e.g. `["Beta Testers", "Seed Pilot"]` |
| `spotifyEpisodeUrl` | `string` | No | Optional Spotify episode URL (`open.spotify.com/episode/...`) for direct embed |
| `audioUrl` | `string` | No | Optional direct audio file URL fallback if no Spotify episode is linked |
| `cheersCount` | `number` | Yes | Default `0` |
| `featured` | `boolean` | Yes | Default `false` |
| `status` | `"pending" \| "published"` | Yes | Default `"pending"` on builder submit |
| `createdAt` | `ISO 8601 string` | Yes | |
| `updatedAt` | `ISO 8601 string` | Yes | |

---

### 2.4 `JourneyEntry` (Living Build Logs)
| Field | Type | Required | Notes |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | Primary key |
| `builderId` | `string` | Yes | FK -> `Builder.id` (or `User.id`) |
| `startupId` | `string` | No | FK -> `Startup.id` |
| `title` | `string` | Yes | Headline |
| `description` | `string` | Yes | Progress / learnings |
| `type` | `JourneyType` | Yes | `"milestone" \| "update" \| "launch"` |
| `date` | `string` | Yes | Display or ISO date |
| `mediaUrl` | `string` | No | Optional screenshot/photo |
| `createdAt` | `ISO 8601 string` | Yes | |

---

### 2.5 `Connection` (Builder-to-Builder Intro Requests)
| Field | Type | Required | Notes |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | Primary key |
| `fromUid` | `string` | Yes | FK -> `User.id` (sender) |
| `fromName` | `string` | Yes | |
| `toUsername` | `string` | Yes | Target builder's `username` |
| `toName` | `string` | Yes | |
| `message` | `string` | Yes | Short intro note |
| `status` | `"pending" \| "accepted" \| "declined"` | Yes | Default `"pending"` |
| `createdAt` | `ISO 8601 string` | Yes | |

---

### 2.6 `Story` (Editorial Articles)
| Field | Type | Required | Notes |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | Primary key |
| `title` | `string` | Yes | |
| `slug` | `string` | Yes | Unique (`/stories/[slug]`) |
| `excerpt` | `string` | Yes | Short summary |
| `content` | `string` | Yes | Markdown or HTML body |
| `coverImageUrl` | `string` | Yes | |
| `youtubeVideoId` | `string` | No | Optional aligned YouTube video ID (auto-embeds on `/stories/[slug]`) |
| `author` | `{ name: string; avatarUrl: string; role: string }` | Yes | |
| `category` | `StoryCategory` | Yes | `"founder" \| "startup" \| "ecosystem" \| "insight"` |
| `readingTime` | `number` | Yes | Minutes |
| `featured` | `boolean` | Yes | |
| `published` | `boolean` | Yes | |
| `createdAt` | `ISO 8601 string` | Yes | |
| `updatedAt` | `ISO 8601 string` | Yes | |

---

### 2.7 `FounderDrop` (Short Video / Audio Lessons)
| Field | Type | Required | Notes |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | Primary key |
| `title` | `string` | Yes | |
| `slug` | `string` | Yes | Unique (`/founder-drops/[slug]`) |
| `quote` | `string` | Yes | Key quote |
| `founderName` | `string` | Yes | |
| `founderRole` | `string` | Yes | |
| `startupName` | `string` | Yes | |
| `avatarUrl` | `string` | Yes | |
| `videoThumbnailUrl` | `string` | Yes | |
| `videoUrl` | `string` | No | Hosted video or YouTube URL |
| `duration` | `string` | Yes | e.g. `"02:14"` |
| `createdAt` | `ISO 8601 string` | Yes | |

---

### 2.8 `Event` (Events & Hubs)
| Field | Type | Required | Notes |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | Primary key |
| `title` | `string` | Yes | |
| `date` | `string` | Yes | e.g. `"OCT 24, 2026"` |
| `time` | `string` | Yes | e.g. `"17:00 WAT"` |
| `location` | `string` | Yes | |
| `country` | `string` | Yes | |
| `type` | `"In-Person" \| "Virtual"` | Yes | |
| `category` | `"Demo Day" \| "Workshop" \| "Hackathon" \| "Summit" \| "Meetup" \| "Live Showcase"` | Yes | Event category |
| `description` | `string` | Yes | |
| `flyerUrl` | `string` | Yes | Event poster / flyer image |
| `registrationUrl` | `string` | Yes | External registration URL (Luma, Eventbrite, Devpost, Meetup, or event site) |
| `registrationPlatform` | `string` | Yes | Label shown on button, e.g. `"Luma"`, `"Eventbrite"`, `"Event Website"` |
| `featured` | `boolean` | Yes | Default `false` |

---

### 2.9 Intake & Growth Tables

#### `Submission` (`/submit` Public Form)
- `id`: `string`
- `type`: `"startup" | "story"`
- `title`: `string`
- `submitterName`: `string`
- `contactEmail`: `string`
- `category`: `string`
- `description`: `string`
- `status`: `"pending" | "reviewed" | "approved"`
- `createdAt`: `ISO 8601 string`

#### `ContactMessage` (`/contact` Form)
- `id`: `string`
- `name`: `string`
- `email`: `string`
- `message`: `string`
- `createdAt`: `ISO 8601 string`

#### `NewsletterSubscriber` (`Footer` Newsletter)
- `id`: `string`
- `email`: `string` (unique, lowercase)
- `source`: `string` (e.g. `"footer"`)
- `createdAt`: `ISO 8601 string`

---

## 3. Recommended REST / JSON Endpoints

| Resource | Endpoints | Auth |
| :--- | :--- | :--- |
| **Auth** | `POST /api/auth/signup`, `POST /api/auth/login`, `POST /api/auth/google`, `GET /api/auth/me` | Public / JWT |
| **Builders** | `GET /api/builders`, `GET /api/builders/:username`, `PUT /api/builders/me`, `GET /api/builders/me/matches` | Public / Builder |
| **Startups** | `GET /api/startups`, `GET /api/startups/:slug`, `POST /api/startups`, `PUT /api/startups/:id`, `POST /api/startups/:id/cheer` | Public / Builder |
| **Build Logs** | `GET /api/builders/:username/journeys`, `POST /api/journeys` | Public / Builder |
| **Connections** | `GET /api/connections`, `POST /api/connections`, `PATCH /api/connections/:id` | Builder |
| **Stories & Drops** | `GET /api/stories`, `GET /api/stories/:slug`, `GET /api/founder-drops`, `GET /api/founder-drops/:slug` | Public (Admin write) |
| **Events** | `GET /api/events` | Public (Admin write) |
| **Intake** | `POST /api/submissions`, `POST /api/contact`, `POST /api/newsletter` | Public |
