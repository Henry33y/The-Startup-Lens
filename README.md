# The Startup Lens

Monorepo for The Startup Lens: an editorial platform for discovering the builders, startups, stories, and everyday realities shaping Africa's next generation of technology.

## Workspaces

| Path | What lives there |
| --- | --- |
| `frontend/` | Next.js web app: marketing pages, auth screens, directory pages, and admin surface |
| `backend/` | Express + TypeScript API with Postgres migrations, cookie-based JWT auth, and resource endpoints |
| `frontend/docs/BACKEND_DATA_MODELS.md` | Source-of-truth data models and endpoint spec shared by both workspaces |
| `.github/workflows/ci.yml` | Frontend and backend CI checks |

The frontend reads public content from the backend API with live records only, and auth, onboarding, dashboard, startup actions, and intake forms use the API with cookie sessions. Legacy Firebase helpers remain in `frontend/src/lib/firebase`.

## Prerequisites

- Node.js 22 or newer
- npm
- Docker with Docker Compose for the local Postgres database

## Frontend

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Set `NEXT_PUBLIC_API_URL` to the backend base URL, which defaults to `http://localhost:4000/api`. For Google login/signup, set `NEXT_PUBLIC_GOOGLE_CLIENT_ID` in the frontend and the same client ID as `GOOGLE_CLIENT_ID` in the backend. See `frontend/README.md` for the Google Cloud origins and other environment variables. For the admin dashboard at `/admin/dashboard`, set backend `ADMIN_EMAILS=asiedudennis30@gmail.com,thestartuplens2@gmail.com` (already in `render.yaml`); either email is promoted to admin only after Google verifies ownership during Google sign-in.

## Backend

```bash
cd backend
npm install
cp .env.example .env
docker compose up -d postgres
npm run db:migrate
npm run db:seed
npm run dev
```

The API listens on [http://localhost:4000](http://localhost:4000) by default. `db:seed` is optional and idempotent; it loads demo accounts and content for local testing. See `backend/README.md` for environment variables, scripts, endpoints, response envelope, and project layout.

## Checks

```bash
(cd frontend && npm run lint && npx tsc --noEmit && npm run build)
(cd backend && npm run typecheck && npm test && npm run build)
```

CI runs the same frontend lint/typecheck/build sequence and backend typecheck/test/build sequence on pushes and pull requests.
