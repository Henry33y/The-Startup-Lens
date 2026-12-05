# The Startup Lens

An editorial platform for discovering the builders, startups, stories, and everyday realities shaping Africa's next generation of technology.

The public site is a dark, interactive marketing experience built around a single idea: look closer at the work before the headlines catch up.

## Stack

- Next.js 16 App Router and React 19
- TypeScript
- Tailwind CSS v4 with project tokens in `src/app/globals.css`
- Framer Motion for entrance, scroll, and text animations
- Firebase Auth, Firestore, and Storage
- Lucide icons

## Getting started

Requires Node.js 22 or newer and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Typecheck without emitting |

## Environment

Copy the values into `.env.local` for local development. The marketing pages run without secrets because Firebase falls back to a demo config, but authentication needs real credentials.

```bash
NEXT_PUBLIC_APP_URL=

NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

## Routes

| Route | Description |
| --- | --- |
| `/` | Landing page and the main Lens story |
| `/discover` | Searchable index across builders, startups, and stories |
| `/stories` | Story listing |
| `/stories/[slug]` | Story detail |
| `/builders` | Builder directory with URL-backed search and filters |
| `/builders/[username]` | Builder profile and journey |
| `/startups` | Startup directory with URL-backed search and filters |
| `/startups/[slug]` | Startup profile, founders, needs, and voice dispatch |
| `/founder-drops` | Founder video drops |
| `/founder-drops/[slug]` | Founder drop detail |
| `/about` | What the Lens is, why it exists, and how it operates |
| `/contact`, `/events`, `/privacy`, `/submit` | Supporting marketing pages |
| `/login`, `/signup` | Authentication |
| `/admin/dashboard` | Admin surface |

`/builders`, `/startups`, and `/discover` read search and filter state from the URL so a copied link restores the same view.

## Content and data

Content is currently static demo data. There is no CMS or application API yet.

- `src/data/startupsStoryData.ts` drives the rich startup records used by `/startups` and `/discover`.
- `src/data/demo/builders.ts` provides builder records and usernames.
- `src/data/demo/stories.ts` provides editorial stories and slugs.
- `src/data/demo/startups.ts` provides the demo startup fallback set.
- `src/data/demo/founder-drops.ts` and `src/data/demo/journeys.ts` provide the remaining demo surfaces.

Firebase is wired for authentication and ready for persistence, but the public site is still seeded from these files.

## Project structure

```text
src/
  app/
    (marketing)/      public pages
    (auth)/           login and signup
    admin/            admin dashboard
  components/
    about/
    builders/
    discovery/
    startups/
    stories/
    landing/
    shared/           reusable primitives and design-system pieces
  data/               static demo content
  lib/                Firebase and shared utilities
```

Feature folders are grouped by capability first. A folder never holds more than three files, and `.ts` files live in model, state, or hook subfolders instead of being mixed with `.tsx` components.

Reusable pieces such as `HighlightText`, `LensRotatingText`, `SectionHeading`, `Select`, `Reveal`, and `AfricaOutline` live in `src/components/shared`.

## Design system

The redesigned pages use a dark editorial palette with flat surfaces and rounded cards. Gradients, glows, and shadows are avoided in this pass.

- Dark tokens are scoped with `html:has(.lens-theme-dark)` so the page, navbar, and footer share the same values without a theme provider.
- Shared chrome uses `.lens-chrome-dark`, which keeps navigation and footer dark on pages that have not been redesigned yet.
- Core tokens include `tsl-black`, `tsl-black-soft`, `tsl-surface`, `tsl-white`, `tsl-white-soft`, `tsl-grey`, `tsl-dark-grey`, `tsl-blue`, and `lens-cream`.
- Hero highlights use the rounded `HighlightText` block or the shared `LensRotatingText` wrapper.
- Motion respects reduced-motion preferences, including the hero rotators and the About operating timeline.

## CI

`.github/workflows/ci.yml` runs on pushes to `main`, pull requests, and manual dispatch:

1. Install with `npm ci` on Node 22 with npm caching.
2. Run `npm run lint`.
3. Run `npx tsc --noEmit`.
4. Run `npm run build`.

Run the same checks locally before pushing.

## Deployment

The app deploys as a standard Next.js project, for example on Vercel. Set the environment variables above in the host, then run `npm run build`. The production server starts with `npm run start`.
