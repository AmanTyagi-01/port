# Portfolio OS API

Production backend for **Portfolio OS v3.0** — Auth, Projects, Certificates, Experience,
Education, Skills, Blog, Gallery, Contact, Analytics, Settings, and Admin modules.

Built with Express.js + TypeScript + MongoDB (Mongoose), JWT auth with access/refresh
tokens, role-based access control, Zod validation, centralized error handling, structured
logging (pino), and a repository/service/controller architecture.

## Quick start (local, no Docker)

```bash
cp .env.example .env
# edit .env — at minimum set MONGODB_URI, JWT_ACCESS_SECRET, JWT_REFRESH_SECRET

npm install
npm run seed      # creates an admin user + sample content
npm run dev        # http://localhost:5000
```

Swagger docs: `http://localhost:5000/api/docs`
Health check: `http://localhost:5000/health`

The seeded admin login is whatever you set `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD`
to in `.env` (defaults to `admin@amantyagi.dev` / `ChangeMe123!` — change this before
deploying anywhere real).

## Quick start (Docker)

```bash
cp .env.example .env
docker compose up --build
```

This starts the API, a MongoDB container, and (optionally) `mongo-express` for browsing
the database:

```bash
docker compose --profile tools up
```

Run the seed script inside the running container:

```bash
docker compose exec api node dist/../scripts/seed.js
# or, during development with tsx:
docker compose exec api npx tsx scripts/seed.ts
```

## Project structure

```
src/
  config/        env loading + validation, logger, database connection
  models/        Mongoose schemas (User, Project, Certificate, Experience,
                 Education, Skill, Blog, Gallery, ContactMessage,
                 AnalyticsEvent, SiteSettings) + shared plugins
                 (audit fields, soft delete)
  repositories/  data-access layer; one per model, extending a generic
                 BaseRepository (CRUD + pagination)
  services/      business logic; this is where rules like "first user
                 becomes admin" or "drafts are hidden from visitors" live
  controllers/   thin HTTP layer — parses the request, calls a service,
                 sends a response
  routes/v1/     route definitions, wiring middleware (auth, validation,
                 rate limiting) to controllers
  middleware/    auth (JWT + RBAC), validation (Zod), security (Helmet,
                 CORS, rate limiting), centralized error handler
  validators/    Zod schemas, one per module
  utils/         AppError hierarchy, async handler, API response envelope,
                 pagination/filter/search query helpers, JWT helpers
  docs/          OpenAPI/Swagger specification
scripts/
  seed.ts        populates realistic Portfolio OS content + an admin user
tests/
  integration/   end-to-end tests against an in-memory MongoDB instance
```

## API conventions

Every successful response uses the same envelope:

```json
{ "success": true, "data": { ... }, "meta": { "page": 1, "total": 42, ... } }
```

Every error uses:

```json
{ "success": false, "error": { "code": "NOT_FOUND", "message": "Project not found" } }
```

List endpoints all support the same query params:

```
GET /api/v1/projects?page=2&limit=10&sort=-createdAt&search=nexus&category=ai
```

## Authentication

- `POST /api/v1/auth/register` — first registered account becomes `admin`; everyone
  after that registers as `visitor` (promote via `PATCH /api/v1/admin/users/:id/role`).
- Access tokens are short-lived JWTs sent in the response body; send them as
  `Authorization: Bearer <token>`.
- Refresh tokens are long-lived JWTs stored in an httpOnly cookie, scoped to
  `/api/v1/auth`, and versioned per-user so `POST /auth/logout-all` (or a password
  change) immediately invalidates every outstanding refresh token.
- Roles: `admin` > `editor` > `visitor`. Most mutation endpoints require `admin` or
  `editor`; destructive deletes require `admin`.

## Connecting the existing frontend

The React frontend (Portfolio OS artifact) currently renders mocked data. To switch
it to this API, only two things need to change on the frontend:

1. Set an environment variable for the API base URL, e.g. `VITE_API_BASE_URL=http://localhost:5000/api/v1`.
2. Replace the hardcoded `PROJECTS` / `SKILL_GROUPS` arrays with a fetch against
   `GET /projects` and `GET /skills/grouped` respectively, reading from the same
   `{ success, data }` envelope documented above.

No other contract changes are required — the response shapes were designed around
the frontend's existing data structures.

## What's intentionally not included in this pass

These are real spec items (Volume 2, sections 85–94) that need external credentials
or infrastructure this environment doesn't have, and are safe to add later without
touching what's already built:

- **Email delivery** (Nodemailer) — password reset and contact-form notifications are
  fully wired up to the point of "send an email here" and currently log instead.
  Plug in SMTP credentials and a `nodemailer.createTransport(...)` call at the two
  marked call sites (`Auth.service.ts`, `Contact.service.ts`).
- **File uploads** (Cloudinary) — `UPLOAD_PROVIDER` env var exists as a switch; the
  upload abstraction itself (`multer` + a Cloudinary SDK call) is not yet implemented.
- **GitHub sync / LinkedIn sync / AI Assistant / Redis cache / 2FA** — out of scope
  for this pass per the original plan; the schema and route structure don't preclude
  adding them later.

## Testing

```bash
npm test
```

Runs integration tests against an in-memory MongoDB (`mongodb-memory-server`) — no
real database needed. Covers registration/login/role-assignment, RBAC enforcement on
mutation endpoints, and draft-content visibility rules.
