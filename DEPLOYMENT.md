# Deploying Portfolio OS

This zip is source code only — `node_modules`, `.next`, and `dist` were removed to
keep the download small. You need to install dependencies before running anything.

## 0. What's in this build

- `apps/web` — Next.js 15.5.25 / React 19 frontend
- `backend` — Express 4 / MongoDB (Mongoose) API
- `packages/*` — shared theme/types/constants/utils (workspace packages; `ui`,
  `hooks`, and `animations` exist as scaffolding but aren't wired into `apps/web`
  in this build — the frontend uses its own local components, unchanged from the
  original design)

This pass focused on **security and buildability**: real auth hardening (CSRF,
brute-force lockout, no hardcoded credentials, audit logging), a patched Next.js
version (the original pinned version had a known CVE), fixed TypeScript/ESLint
errors, and a verified production build on both sides. It did **not** rebuild a
custom component library or add new animation/motion work — the frontend is
functionally complete and good-looking, just not restyled beyond its original
design.

## 1. Local setup

```bash
cd portfolio-os
npm install --legacy-peer-deps   # workspace has a React 19 / some-devdep peer conflict; this is expected
```

Copy the env examples and fill in real values:
```bash
cp backend/.env.example backend/.env
cp apps/web/.env.example apps/web/.env.local
```

### Backend `.env` — required values
- `MONGODB_URI` — a real connection string (see step 2)
- `JWT_ACCESS_SECRET` / `JWT_REFRESH_SECRET` — two different long random strings
  (`openssl rand -hex 32` twice)
- `SEED_ADMIN_PASSWORD` — **you must set this yourself.** There is no default,
  and the app refuses to start in production without it. Pick a real password.
- `COOKIE_SECRET` — another random string (optional in dev — one is generated
  automatically if you leave it blank locally, but required in production)
- `CLIENT_URL` — your deployed frontend URL (e.g. `https://yourdomain.com`)

### Frontend `.env.local` — required values
- `NEXT_PUBLIC_API_BASE_URL` — your deployed backend URL + `/api/v1`
- `NEXT_PUBLIC_SITE_URL` — your deployed frontend URL

Run locally to confirm everything works before deploying:
```bash
# terminal 1
cd backend && npm run dev

# terminal 2
cd apps/web && npm run dev
```

Then seed the database once (creates your admin account):
```bash
cd backend && npm run seed
```
Log in at `http://localhost:3000/admin/login` with `SEED_ADMIN_EMAIL` /
`SEED_ADMIN_PASSWORD` from your `.env`.

## 2. Get a MongoDB database

Easiest free option: [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) — create
a free M0 cluster, add a database user, allow network access from anywhere (or
your hosting provider's IPs), and copy the connection string into `MONGODB_URI`.

## 3. Deploy the backend (Express API)

Simplest options: **Render** or **Railway** (both have a free/cheap tier that
supports long-running Node processes, which this needs — it's not a serverless
function).

On Render:
1. New Web Service → connect this repo → root directory `backend`
2. Build command: `npm install && npm run build`
3. Start command: `npm start`
4. Add all the backend `.env` variables above in the dashboard's environment
   settings — **do not commit `.env` to git**
5. Once deployed, run the seed script once via Render's shell tab: `npm run seed`

## 4. Deploy the frontend (Next.js)

**Vercel** is the natural fit for Next.js.
1. Import this repo → root directory `apps/web`
2. Add the frontend env vars in Vercel's dashboard, pointing
   `NEXT_PUBLIC_API_BASE_URL` at your live backend from step 3
3. Deploy

## 5. Point your domain at it

- In Vercel: Project → Settings → Domains → add your domain, follow the DNS
  instructions it gives you (usually a CNAME or A record at your registrar)
- Update `CLIENT_URL` on the backend to match your final domain, and
  `NEXT_PUBLIC_SITE_URL` on the frontend — then redeploy both so CORS and
  metadata reflect the real domain

## 6. After going live — change the admin password

Log in once with the seeded credentials, then use the admin dashboard's
"Change Password" flow (or `PATCH /api/v1/auth/change-password`) to set a
password only you know, distinct from whatever went into `SEED_ADMIN_PASSWORD`
during setup.

## Known limitations of this build

- **Real HTTP integration tests were not run** — `mongodb-memory-server` and
  `supertest` are present as devDependencies and the test files exist, but I
  could not confirm the MongoDB binary download works in the sandbox this was
  built in. Run `cd backend && npm test` yourself once you have this locally to
  verify.
- **5 known code-duplication spots** (5 near-identical admin list pages, 2
  near-identical timeline components) were left as-is this pass — functional,
  just not deduplicated into shared components.
- **No CSP nonce setup** — the frontend's Content-Security-Policy allows
  `'unsafe-inline'` for scripts/styles, which is required by Next.js's own
  inline hydration bootstrap. This is a normal, accepted tradeoff for Next.js
  apps without a custom nonce-per-request setup.
