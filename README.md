# The Startup Lens

Monorepo for The Startup Lens: an editorial platform for discovering the builders, startups, stories, and everyday realities shaping Africa's next generation of technology.

## Workspaces

| Path | What lives there |
| --- | --- |
| `frontend/` | Next.js web app: marketing pages, auth screens, directory pages, and admin surface |
| `backend/` | Express + TypeScript API with Postgres migrations, cookie-based JWT auth, and resource endpoints |
| `frontend/docs/BACKEND_DATA_MODELS.md` | Source-of-truth data models and endpoint spec shared by both workspaces |
| `.github/workflows/ci.yml` | Frontend and backend CI checks |

The frontend is not wired to the backend yet. It still renders demo content and uses Firebase Auth. The backend API is implemented and ready for that migration.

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

Open [http://localhost:3000](http://localhost:3000). See `frontend/README.md` for routes, environment variables, and design-system notes.

## Backend

```bash
cd backend
npm install
cp .env.example .env
docker compose up -d postgres
npm run db:migrate
npm run dev
```

The API listens on [http://localhost:4000](http://localhost:4000) by default. See `backend/README.md` for environment variables, scripts, endpoints, response envelope, and project layout.

## Checks

```bash
(cd frontend && npm run lint && npx tsc --noEmit && npm run build)
(cd backend && npm run typecheck && npm test && npm run build)
```

CI runs the same frontend lint/typecheck/build sequence and backend typecheck/test/build sequence on pushes and pull requests.
