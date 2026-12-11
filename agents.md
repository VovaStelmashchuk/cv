# CLAUDE.md

Personal CV site: a static React page plus a tiny Express backend that records analytics into Postgres.

## Structure

- `client/` — React + Vite + Tailwind v4. All CV content lives in `client/src/data.ts`.
- `backend/` — Express 5. Serves `client/dist` and `POST /api/analytics`, `GET /api/health`.
  Creates the `analytics_event` table on startup (`backend/src/db/migrate.ts`).

## Analytics

- `analytics_event(uuid, device_session, action, data jsonb, created_at)` — same shape as the stream project, minus users.
- `device_session` is an httpOnly cookie UUID set by the backend.
- `page_view` fires on load (path, referrer, utm_*, language, screen, timezone); the server adds `userAgent`.
- Every link must be a `TrackedLink` with a `tag` — clicks are sent as `click_<tag>`.

## Dev

`mise run dev` — Postgres on :5433 (Docker), backend on :3000, Vite on :5173 (proxies `/api`).

## CI/CD

`.github/workflows/build-and-deploy.yml` on push to `main`: builds one image to GHCR and deploys
`docker-stack.yml` (stack `cv`, service `app`, port 3000) to Docker Swarm over SSH.
Needs `vars.HOST`, `vars.USERNAME`, `secrets.ROOT_SSH_PRIVATE_KEY`, `secrets.POSTGRES_URL`.

## Rules

- TypeScript everywhere; no redundant comments.
