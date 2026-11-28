# Portfolio OS v3.0 — Web Frontend

Real Next.js 15 + React 19 app implementing Portfolio OS per the spec's section 68 stack
(Next.js App Router, Tailwind v4, Framer Motion, Zustand, TanStack Query, React Hook Form +
Zod, next/font). Talks to the `portfolio-os-api` backend over HTTP.

## Quick start

```bash
cp .env.example .env.local
# set NEXT_PUBLIC_API_BASE_URL to wherever portfolio-os-api is running

npm install
npm run dev   # http://localhost:3000
```

The backend (`portfolio-os-api`) needs to be running and seeded for most pages to show
real content — see that project's README. Pages degrade gracefully (empty states, not
crashes) if the API is unreachable or has no data yet.

## What's real vs. mocked

Every page in this project fetches from the real backend API — there is no hardcoded
project/skill/blog data left over from the earlier single-file artifact version. If a
collection is empty, the page shows an honest empty state rather than fake placeholder
content.

**Genuinely live, no credentials needed:** the GitHub Dashboard (`/github`) calls GitHub's
public REST API directly and shows real repos/stats for `AmanTyagi-01`.

**Needs you to add content via the backend (seed script or future admin UI):** Projects,
Certificates, Experience, Education, Skills, Blog, Gallery, Site Settings (including the
résumé PDF URL).

## Theme engine

Ported from the original artifact, now driven by Zustand (`providers/theme-store.ts`,
persisted to localStorage) instead of React Context, with the six theme palettes defined
in `styles/theme.css` as plain CSS custom properties — switching themes never causes a
React re-render of the whole tree, just a `data-theme` attribute change on `<html>`.
`providers/theme-init-script.tsx` injects a tiny blocking script so a returning visitor's
saved theme applies before first paint (no flash of the default theme).

The binary-decode hidden feature (Cyber Red theme only — spec section 45) is implemented
in `components/GenerativeBackground.tsx`, tuned to the spec's 20-second interval / 2-second
hold.

## Command Palette, Terminal, Easter Eggs

- `⌘K` / `Ctrl+K` — command palette (`components/CommandPalette.tsx`): navigate, switch
  theme, download résumé, launch the terminal, open GitHub.
- `` Ctrl+` `` — developer terminal (`components/Terminal.tsx`): `help`, `about`, `projects`,
  `resume`, `experience`, `education`, `github`, `contact`, `stats`, `journey`,
  `theme <id>`, `clear`, `exit`, plus the spec's hidden commands (`matrix`, `future`,
  `coffee`, `konami`, `secret`).
- Konami code (↑↑↓↓←→←→BA) anywhere on the site switches to the Emerald Matrix theme.

Both palette and terminal state are owned by `components/GlobalShortcuts.tsx` via a
context (`useShortcuts()`), so the visible ⌘K button in the nav bar and the global
keyboard listener always control the same state — not two independent copies of it.

## Known gaps (honest, not hidden)

- **Admin panel** (`/admin/*`) is not yet built. The backend already supports everything
  it would need (auth, RBAC, every module's CRUD routes, `/admin/dashboard`,
  `/admin/users`) — this is purely a missing frontend.
- **Coding Profiles, Achievements, Testimonials** have no backend model yet, so there's
  nothing for a frontend page to fetch. Out of scope for this pass.
- **3D portrait / Three.js** (spec section 99/68) is not implemented. `three`,
  `@react-three/fiber`, and `@react-three/drei` are listed as dependencies for when this
  is built, but nothing currently imports them.
- **Resume PDF** — the download page works, but shows an honest "not uploaded yet" state
  until a real PDF is attached via Settings (`resumeUrl`) — there's no fake/dead link.
- **SEO completeness** — per-page `<title>`/`description` metadata is wired via Next's
  Metadata API, but sitemap.xml, robots.txt, and JSON-LD structured data are not yet
  generated.
- **ShadCN UI** (spec section 68) isn't a package dependency — it's a CLI that copies
  component source directly into your project (`npx shadcn@latest add button`, etc.).
  Run that yourself once you have npm registry access; nothing here blocks it.
- **react-hook-form / zod** are wired for the Contact form only so far; not yet used for
  any admin forms (since the admin panel doesn't exist yet).

## Project structure

Matches spec section 70:

```
app/            Next.js App Router pages (one folder per route)
components/     Shared UI components
hooks/          useInView, useScrollProgress, useReducedMotion
providers/      Zustand stores (theme, auth), ThemeProvider, QueryProvider
services/       Typed fetch wrappers, one per backend module
lib/            API client, binary-decode letterform logic
types/          Shared TypeScript types matching the backend's API contract
styles/         globals.css (design tokens) + theme.css (per-theme overrides)
```
