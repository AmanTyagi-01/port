# Portfolio OS v3.0

> Engineering ideas into intelligent digital products.
> — Aman Tyagi

A production-grade personal portfolio built as a full-stack software product, not a resume website.

## What's in here

```
portfolio-os/
├── apps/web/              Next.js 15 frontend (→ Vercel)
├── apps/admin/            Standalone admin dashboard (optional; web app includes admin routes)
├── backend/               Express + TypeScript API (→ Render)
├── packages/
│   ├── types/             Shared TypeScript interfaces (API envelope, all models)
│   ├── constants/         Design tokens, theme configs, nav items, section order
│   ├── utils/             Pure shared utilities (slugify, formatCount, fuzzyMatch, etc.)
│   ├── theme/             CSS variables + theme engine (globals.css, theme.css)
│   ├── ui/                Component type definitions + constants (actual components in apps/web)
│   └── config/            Shared tsconfig base configs
├── docker/                docker-compose for local full-stack dev
├── .github/workflows/     CI (lint + typecheck + test + build) and deploy pipelines
└── docs/                  Architecture documentation
```

## Quick start

**Prerequisites:** Node 20+, Docker (optional but recommended for local MongoDB)

```bash
# Clone
git clone https://github.com/AmanTyagi-01/portfolio-os.git
cd portfolio-os

# Install all workspace dependencies at once
npm install

# Copy env templates
cp backend/.env.example backend/.env          # fill in MONGODB_URI + JWT secrets
cp apps/web/.env.example apps/web/.env.local  # set NEXT_PUBLIC_API_BASE_URL

# Seed the database with real portfolio content
npm run seed

# Start everything
npm run dev        # runs api (port 5000) + web (port 3000) concurrently
```

Or with Docker (everything including MongoDB in one command):

```bash
docker compose -f docker/docker-compose.yml up --build
```

## Key URLs (local)

| Service | URL |
|---|---|
| Portfolio | http://localhost:3000 |
| API | http://localhost:5000/api/v1 |
| Swagger docs | http://localhost:5000/api/docs |
| Health check | http://localhost:5000/health |
| MongoDB UI | http://localhost:8081 (if using Docker `--profile tools`) |

## Environment variables

**Backend** (`backend/.env`): see `backend/.env.example`  
Required: `MONGODB_URI`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`

**Frontend** (`apps/web/.env.local`): see `apps/web/.env.example`  
Required: `NEXT_PUBLIC_API_BASE_URL`

## Admin access

First user to register automatically becomes `admin`. After seeding:

```
Email:    admin@amantyagi.dev   (from SEED_ADMIN_EMAIL in backend/.env)
Password: ChangeMe123!          (from SEED_ADMIN_PASSWORD — change this immediately)
```

Admin UI: http://localhost:3000/admin/dashboard

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 15, React 19, TypeScript, Tailwind CSS v4, Zustand, TanStack Query |
| Animations | Canvas API (generative backgrounds), Framer Motion, CSS transitions |
| Backend | Express.js, TypeScript, MongoDB (Mongoose), JWT auth |
| DevOps | GitHub Actions CI/CD, Docker, Vercel (frontend), Render (backend) |
| Fonts | Space Grotesk (headings) · Inter (body) · JetBrains Mono (code) · Fira Code (terminal) · IBM Plex Mono (numbers) |

## Features

- **6-theme engine** — Cyber Red, Aurora Purple, Emerald Matrix, Ocean Blue, Midnight Gold, Minimal White. Each theme swaps the entire canvas animation system (binary rain, aurora particles, matrix code-fall, ocean waves, gold dust, minimal dots) — not just colors.
- **Binary-decode hidden feature** — after 25s idle in the Cyber Red theme, the falling binary rain silently resolves into "AMAN TYAGI", glows, holds 2 seconds, then dissolves back to noise.
- **Live GitHub integration** — hero badge and GitHub Dashboard page fetch real data from the GitHub public API at hourly revalidation cadence.
- **Global search** — `GET /api/v1/search?q=...` searches across projects, blog, certificates, skills, and experience simultaneously. Consumed by the ⌘K command palette (debounced, 280ms).
- **Command palette** (⌘K) — navigate, switch themes, search content, launch terminal.
- **Developer terminal** (Ctrl+\`) — real commands (`help`, `projects`, `github`, `theme`, etc.) plus hidden easter eggs (`matrix`, `coffee`, `future`, `konami`).
- **Konami code** — ↑↑↓↓←→←→BA unlocks the Matrix theme from any page.
- **Admin CMS** — Projects (full CRUD), Messages (inbox + status), Settings, Users (role management) at `/admin/dashboard`. Protected by JWT + RBAC; real backend enforcement independent of client-side guard.
- **Loading boot sequence** — sequential status lines + progress bar before first paint.

## Running tests

```bash
npm run test                          # all workspaces
npm run test --workspace=backend      # backend integration tests only
```

Backend tests use `mongodb-memory-server` — no real database needed.

## Deployment

See `docs/DEPLOYMENT.md` for step-by-step Vercel + Render + MongoDB Atlas setup.

Required GitHub Secrets for CI/CD:
- `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`
- `RENDER_DEPLOY_HOOK_URL`
- `LHCI_GITHUB_APP_TOKEN` (optional, for Lighthouse CI PR annotations)
