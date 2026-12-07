# The Startup Lens — Builder Onboarding, Dashboard & Community Architecture

This document defines how **The Startup Lens** keeps the public site simple and fast for casual visitors while giving signed-in builders an engaging, MLH/Devpost-inspired workspace to document their startups, post progress, and connect with peers.

---

## 1. Two-Track User Experience

| Audience | Experience | Routes |
| :--- | :--- | :--- |
| **Casual Visitors** (readers, partners, investors) | Clean editorial & discovery site: read stories, watch YouTube episodes, browse startups/builders, RSVP to events, book studio services. | `/`, `/stories`, `/startups`, `/builders`, `/events`, `/discover`, `/about` |
| **Signed-In Builders** (founders, engineers, operators) | Personal workspace to manage their profile, submit/update their startup, post build logs, and connect with other builders. | `/signup` → `/onboarding` → `/dashboard` |

---

## 2. Builder Onboarding Flow (`/signup` → `/onboarding`)

When a builder clicks **Join the Lens** (`/signup`) and creates an account (Email/Password or Google Auth via Firebase Auth):

1. **Step 1 — Builder Identity:**
   - `displayName`, unique `username` (auto-suggested, checked for uniqueness), `avatarUrl`, `country`, `city`, `role`, `bio` (1–2 sentences), `skills[]` (multi-select tags).
2. **Step 2 — Current Build & Intent:**
   - `startupName` & `stage` (`Idea` | `MVP` | `Launched`), OR "Exploring / Looking to join a team".
   - **Looking For Tags** (inspired by MLH/Devpost): `Co-founder`, `Feedback`, `Beta Testers`, `Technical Collaborator`, `Early Users`.
3. **Redirect to `/dashboard`:**
   - Creates `builders/{uid}` in Firestore and immediately lands the builder in their personal **Builder Dashboard**.

---

## 3. Builder Dashboard (`/dashboard`)

A focused, fun, low-friction control center with 4 clear tabs:

1. **Overview & Signal Score:**
   - Profile completion checklist (avatar, bio, first build log, linked startup) with instant progress bar.
   - Live counters: Profile Views, Startup Cheers, Milestones Logged, Connections.
2. **My Profile:**
   - Edit `displayName`, `bio`, `city`, `country`, `skills[]`, `lookingFor[]`, and social links (GitHub, LinkedIn, X).
   - Live preview link to `/builders/[username]`.
3. **My Startup (`/dashboard/startup`):**
   - Submit a new startup or update an existing one (`name`, `tagline`, `category`, `stage`, `problem`, `solution`, `coverImageUrl`, `metrics`, `needsRightNow[]`).
   - Submissions go to `startups/{id}` with `status: "pending" | "published"` (or appear immediately on the builder's profile and enter editorial review for the public `/startups` directory).
4. **Build Logs / Journey (`/dashboard/logs`):**
   - Quick "Post Update" form (`title`, `description`, `type: milestone | update | launch`, `date`, optional screenshot).
   - Appends to `journeys` collection and updates the **Living Build Journey** timeline on `/builders/[username]`.

---

## 4. Builder-to-Builder Connection & Discovery Algorithm (MLH / Devpost Model)

To make `/builders` and `/dashboard` feel alive without turning into a noisy social network:

1. **Smart Peer Matching ("Builders Near Your Stage & Stack"):**
   - Score other builders based on:
     - **Complementary Skills** (e.g., an engineer matched with a GTM/product operator, or shared domain like `Fintech` / `AI`).
     - **Same Hub / City** (`Accra`, `Lagos`, `Nairobi`, `Kigali`, `Dakar`).
     - **Matching `lookingFor` / `needsRightNow`** tags (e.g., Builder A needs `Beta Testers`, Builder B is open to `Testing & Feedback`).
2. **Low-Friction Interactions:**
   - **Cheer / Boost:** One-click cheer on a startup or build log (already patterned in `StartupCheer.tsx`).
   - **Request Intro / Collab:** Sends a structured intro note (`fromBuilderId`, `toBuilderId`, `reason`, `message`) stored in `connections/{id}` with email/dashboard notification — no spammy open DMs.
3. **Badges & Momentum (Fun without Clutter):**
   - Simple earned badges on `/builders/[username]`: `Verified Builder`, `3+ Build Logs`, `Launched MVP`, `Cohort / Event Alumni`.

---

## 5. Firestore Collections Summary

- `builders/{uid}` — Profile, skills, `lookingFor[]`, `startupIds[]`, `badges[]`
- `startups/{startupId}` — Startup details, `founderIds[]`, `needsRightNow[]`, `cheersCount`, `status`
- `journeys/{entryId}` — Build log entries linked by `builderId` & `startupId`
- `connections/{connectionId}` — Builder-to-builder intro/collab requests (`pending` | `accepted`)
- `submissions/{submissionId}` — Public `/submit` pitches from unauthenticated visitors
- `newsletter_subscribers/{id}` — Footer newsletter signups (already wired in `Footer.tsx`)
