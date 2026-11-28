# Portfolio OS v3.0 — Architecture

## System Overview

```
                    ┌─────────────────┐
                    │   Visitor / You │
                    └────────┬────────┘
                             │ HTTPS
                    ┌────────▼────────┐
                    │  Next.js (web)  │  Vercel
                    │  apps/web       │
                    └────────┬────────┘
                             │
            ┌────────────────▼────────────────┐
            │      Express API (backend)      │  Render
            │   /api/v1/{resource}            │
            └───────┬──────────────┬──────────┘
                    │              │
         ┌──────────▼──┐    ┌──────▼──────┐
         │ MongoDB Atlas│    │ GitHub API  │
         │  (all data)  │    │  (public)   │
         └─────────────┘    └─────────────┘
```

## Request Flows

### Public page (e.g. /projects)
1. Next.js Server Component calls `projectsService.list()` — `fetch()` to the Express API
2. Express: rate-limit check → `ProjectController.listProjects` → `ProjectService.list` → MongoDB query
3. Paginated JSON response → Next.js renders HTML with ISR (60s revalidation) → served to browser
4. Client hydrates. ProjectsGrid (Client Component) enables filtering and interaction.

### Blog post view (with view counter)
1. Next.js calls `cache(blogService.getBySlug)` — `cache()` ensures ONE fetch per request
   even though both `generateMetadata` and the page body call `getBySlug`
2. Backend's `GET /blog/slug/:slug` increments the view count atomically, returns the post
3. Result: exactly 1 view increment per page visit (the `cache()` fix is documented in
   `app/blog/[slug]/page.tsx`)

### Authenticated admin action (e.g. creating a project)
1. Admin's browser holds an access token in Zustand memory (never localStorage)
2. Client sends `Authorization: Bearer <token>` to the API
3. `protect()` middleware verifies JWT signature, looks up the user to confirm they still
   exist, attaches `req.user = { id, role }`
4. `restrictTo("admin", "editor")` checks the role — 403 if wrong
5. Controller calls service → Mongoose → MongoDB

### Token refresh (silent session restore on reload)
1. On `AppShell` mount, `authStore.initialize()` calls `POST /auth/refresh`
2. Refresh token is an httpOnly cookie (never readable by JS), SameSite=None in
   production (required for cross-site: Vercel frontend + Render backend)
3. Backend validates token + version (incremented on logout-all/password-change)
4. Returns new access token → stored in Zustand memory

## Key Design Decisions

### Why `cache()` on blog/project server fetches?
Next.js's built-in fetch deduplication doesn't apply when `revalidate: 0`
is used (opts out of the cache entirely). `React.cache()` deduplicates at the
per-request level regardless — exactly what we need so `generateMetadata` and
the page component don't each trigger a separate view-count increment.

### Why access tokens in memory, not cookies?
Short-lived access tokens (15min) don't need to persist across page loads —
`initialize()` restores them silently from the long-lived httpOnly refresh cookie.
Keeping access tokens out of both localStorage (XSS risk) and cookies (CSRF risk
if not handled carefully) is a deliberate security choice. The refresh cookie IS
a cookie but is httpOnly (JS-inaccessible), path-scoped to `/api/v1/auth`, and
SameSite=None+Secure in production.

### Why is draft visibility enforced in the service layer, not middleware?
Because "draft" means different things per entity (Project.status="draft",
Blog.isPublished=false) and the business rule is "editors/admins can see drafts,
everyone else gets 404" — not a blanket auth check. Putting it in `assertVisible()`
inside the service keeps the rule close to the data, makes it easy to test, and
avoids confusing 403 (forbidden) vs 404 (not found) semantics — returning 404 is
deliberate so existence of unpublished content isn't leaked to anonymous callers.

### Why MongoDB over PostgreSQL for the portfolio?
The content model is document-shaped: a Project has nested `media`, `links`,
`details`, `techStack[]`, `tags[]`, `gallery[]` — fields that vary per project and
evolve over time. A relational schema would require many JOIN tables for what is
ultimately a flexible CMS, adding complexity without the referential integrity
benefits (there's no financial data or cross-entity relationships that need strict
consistency). MongoDB's flexible schema and Mongoose's validation layer provides
the right tradeoff for this use case.

### Why two routing systems? (anchor-scroll on home, page routing elsewhere)
The home page is intentionally a long-scroll experience (hero → about → skills →
projects → contact) matching the spec's "section order" vision. Project detail pages,
blog posts, certificates, gallery, GitHub dashboard, and admin each deserve their own
URL for shareability, SEO, and clean `generateMetadata`. The two approaches coexist:
the home page scrolls between sections, the nav links route to dedicated pages.

## Database Collections

| Collection | Purpose | Soft delete | Draft/publish |
|---|---|---|---|
| users | Auth + RBAC | ✓ | — |
| projects | Portfolio work | ✓ | status field |
| certificates | Credentials | ✓ | — |
| experience | Work history | ✓ | — |
| education | Academic history | ✓ | — |
| skills | Tech skills | ✓ | — |
| blogs | Blog posts | ✓ | isPublished |
| gallery | Media items | ✓ | — |
| contactmessages | Inbox | — | status field |
| analyticsevents | Visitor events | — | append-only |
| sitesettings | Singleton config | — | — |

## Performance Strategy

- **ISR** (Incremental Static Regeneration) for all public list/detail pages
- **`revalidate: 0`** only on blog detail (view counter side effect)
- **`React.cache()`** on any server fetch called in both `generateMetadata` and page body
- **`next/font`** for all 5 typefaces — self-hosted, no Google Fonts RTT per visit
- **`output: "standalone"`** in next.config.mjs for lean Docker image
- **Canvas-based backgrounds** — generative, not video; no large asset downloads
- **Lazy loading** on images (native `loading="lazy"` + Intersection Observer in Reveal)

## Security

- Helmet, HPP, express-mongo-sanitize, CORS with explicit origin allow-list
- JWT: access tokens (15min, memory-only), refresh tokens (30d, httpOnly cookie, versioned)
- Rate limiters: 300 req/15min global, 20 auth attempts/15min, 5 contact messages/hour
- Soft delete everywhere — nothing is truly gone, recoverable from DB if needed
- Draft visibility via service-layer `assertVisible()` — 404, not 403, to avoid leaking existence
