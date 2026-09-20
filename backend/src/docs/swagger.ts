import { env } from "../config/env";

/**
 * Hand-authored OpenAPI 3.0 document. Kept as a plain TS object (rather
 * than JSDoc-comment generation) so it's easy to extend per-module as
 * routes evolve, and so it has zero extra build-time dependencies.
 *
 * This documents the response envelope and the most commonly used
 * endpoints in detail; remaining CRUD endpoints follow the same
 * createX/updateX/listX shape per module and are listed with summaries.
 */

const successEnvelope = {
  type: "object",
  properties: {
    success: { type: "boolean", example: true },
    data: { type: "object" },
    message: { type: "string" },
    meta: { $ref: "#/components/schemas/PaginationMeta" },
  },
};

const errorEnvelope = {
  type: "object",
  properties: {
    success: { type: "boolean", example: false },
    error: {
      type: "object",
      properties: {
        code: { type: "string", example: "NOT_FOUND" },
        message: { type: "string", example: "Project not found" },
        details: { type: "object", nullable: true },
      },
    },
  },
};

function listModule(name: string, tag: string, idParam = "id") {
  const base = `/${name}`;
  return {
    [base]: {
      get: {
        tags: [tag],
        summary: `List ${tag.toLowerCase()} (paginated, filterable, searchable)`,
        parameters: [
          { name: "page", in: "query", schema: { type: "integer", default: 1 } },
          { name: "limit", in: "query", schema: { type: "integer", default: 20 } },
          { name: "sort", in: "query", schema: { type: "string", example: "-createdAt" } },
          { name: "search", in: "query", schema: { type: "string" } },
        ],
        responses: {
          "200": {
            description: "Paginated list",
            content: { "application/json": { schema: { $ref: "#/components/schemas/SuccessResponse" } } },
          },
        },
      },
      post: {
        tags: [tag],
        summary: `Create a new ${tag.toLowerCase().replace(/s$/, "")}`,
        security: [{ bearerAuth: [] }],
        responses: {
          "201": { description: "Created" },
          "401": { description: "Unauthorized" },
          "403": { description: "Forbidden — requires admin or editor role" },
          "422": { description: "Validation error" },
        },
      },
    },
    [`${base}/{${idParam}}`]: {
      get: {
        tags: [tag],
        summary: `Get a single ${tag.toLowerCase().replace(/s$/, "")} by id`,
        parameters: [{ name: idParam, in: "path", required: true, schema: { type: "string" } }],
        responses: { "200": { description: "Found" }, "404": { description: "Not found" } },
      },
      patch: {
        tags: [tag],
        summary: `Update a ${tag.toLowerCase().replace(/s$/, "")}`,
        security: [{ bearerAuth: [] }],
        parameters: [{ name: idParam, in: "path", required: true, schema: { type: "string" } }],
        responses: { "200": { description: "Updated" }, "401": { description: "Unauthorized" } },
      },
      delete: {
        tags: [tag],
        summary: `Delete (soft-delete where supported) a ${tag.toLowerCase().replace(/s$/, "")}`,
        security: [{ bearerAuth: [] }],
        parameters: [{ name: idParam, in: "path", required: true, schema: { type: "string" } }],
        responses: { "200": { description: "Deleted" }, "401": { description: "Unauthorized" } },
      },
    },
  };
}

export const swaggerSpec = {
  openapi: "3.0.3",
  info: {
    title: "Portfolio OS API",
    version: "1.0.0",
    description:
      "Production backend for Portfolio OS v3.0 — Auth, Projects, Certificates, Experience, Education, " +
      "Skills, Blog, Gallery, Contact, Analytics, Settings, and Admin modules. " +
      "All successful responses use the `{ success, data, meta? }` envelope; all errors use " +
      "`{ success: false, error: { code, message, details? } }`.",
  },
  servers: [{ url: `http://localhost:${env.PORT}/api/${env.API_VERSION}`, description: "Local development" }],
  tags: [
    { name: "Auth" },
    { name: "Projects" },
    { name: "Certificates" },
    { name: "Experience" },
    { name: "Education" },
    { name: "Skills" },
    { name: "Blog" },
    { name: "Gallery" },
    { name: "Contact" },
    { name: "Analytics" },
    { name: "Search" },
    { name: "Settings" },
    { name: "Admin" },
  ],
  components: {
    securitySchemes: {
      bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" },
    },
    schemas: {
      SuccessResponse: successEnvelope,
      ErrorResponse: errorEnvelope,
      PaginationMeta: {
        type: "object",
        properties: {
          page: { type: "integer" },
          limit: { type: "integer" },
          total: { type: "integer" },
          totalPages: { type: "integer" },
          hasNextPage: { type: "boolean" },
          hasPrevPage: { type: "boolean" },
        },
      },
    },
  },
  paths: {
    "/auth/register": {
      post: {
        tags: ["Auth"],
        summary: "Register a new account (first registered user becomes admin)",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["name", "email", "password"],
                properties: {
                  name: { type: "string", example: "Aman Tyagi" },
                  email: { type: "string", format: "email" },
                  password: { type: "string", format: "password", minLength: 8 },
                },
              },
            },
          },
        },
        responses: {
          "201": { description: "Account created, returns user + accessToken (refresh token set as httpOnly cookie)" },
          "409": { description: "Email already registered" },
        },
      },
    },
    "/auth/login": {
      post: {
        tags: ["Auth"],
        summary: "Log in with email + password",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["email", "password"],
                properties: {
                  email: { type: "string", format: "email" },
                  password: { type: "string", format: "password" },
                },
              },
            },
          },
        },
        responses: { "200": { description: "Logged in" }, "401": { description: "Invalid credentials" } },
      },
    },
    "/auth/refresh": {
      post: {
        tags: ["Auth"],
        summary: "Exchange a refresh token (httpOnly cookie) for a new access token",
        responses: { "200": { description: "New access token issued" }, "401": { description: "Refresh token invalid/expired/revoked" } },
      },
    },
    "/auth/logout": {
      post: { tags: ["Auth"], summary: "Clear the refresh token cookie", responses: { "200": { description: "Logged out" } } },
    },
    "/auth/logout-all": {
      post: {
        tags: ["Auth"],
        summary: "Revoke all refresh tokens for the current user across every device",
        security: [{ bearerAuth: [] }],
        responses: { "200": { description: "All sessions revoked" } },
      },
    },
    "/auth/me": {
      get: {
        tags: ["Auth"],
        summary: "Get the currently authenticated user",
        security: [{ bearerAuth: [] }],
        responses: { "200": { description: "Current user" }, "401": { description: "Unauthorized" } },
      },
    },
    "/auth/change-password": {
      post: {
        tags: ["Auth"],
        summary: "Change password (requires current password); revokes all sessions on success",
        security: [{ bearerAuth: [] }],
        responses: { "200": { description: "Password changed" }, "400": { description: "Current password incorrect" } },
      },
    },
    "/auth/forgot-password": {
      post: { tags: ["Auth"], summary: "Request a password reset token", responses: { "200": { description: "Generic confirmation (does not leak account existence)" } } },
    },
    "/auth/reset-password": {
      post: { tags: ["Auth"], summary: "Reset password using a reset token", responses: { "200": { description: "Password reset" }, "400": { description: "Token invalid/expired" } } },
    },

    ...listModule("projects", "Projects"),
    "/projects/featured": {
      get: { tags: ["Projects"], summary: "Get featured projects", responses: { "200": { description: "Featured projects" } } },
    },
    "/projects/slug/{slug}": {
      get: {
        tags: ["Projects"],
        summary: "Get a project by slug (draft projects return 404 to non-admin/editor callers)",
        parameters: [{ name: "slug", in: "path", required: true, schema: { type: "string" } }],
        responses: { "200": { description: "Found" }, "404": { description: "Not found or draft" } },
      },
    },

    ...listModule("certificates", "Certificates"),
    ...listModule("experience", "Experience"),
    ...listModule("education", "Education"),
    ...listModule("skills", "Skills"),
    "/skills/grouped": {
      get: {
        tags: ["Skills"],
        summary: "Get all skills grouped by category (matches the Skills UI's grouped-card layout)",
        responses: { "200": { description: "Skills grouped by category" } },
      },
    },
    ...listModule("blog", "Blog"),
    "/blog/slug/{slug}": {
      get: {
        tags: ["Blog"],
        summary: "Get a blog post by slug and increment its view count (unpublished posts return 404 to non-admin/editor callers)",
        parameters: [{ name: "slug", in: "path", required: true, schema: { type: "string" } }],
        responses: { "200": { description: "Found" }, "404": { description: "Not found or unpublished" } },
      },
    },
    ...listModule("gallery", "Gallery"),

    "/contact": {
      post: {
        tags: ["Contact"],
        summary: "Submit the public contact form (rate-limited to 5/hour per IP)",
        responses: { "201": { description: "Message received" }, "429": { description: "Too many messages" } },
      },
      get: {
        tags: ["Contact"],
        summary: "List contact messages (admin only)",
        security: [{ bearerAuth: [] }],
        responses: { "200": { description: "Paginated messages" } },
      },
    },

    "/analytics/events": {
      post: { tags: ["Analytics"], summary: "Record a single analytics event from the frontend", responses: { "201": { description: "Recorded" } } },
    },
    "/analytics/summary": {
      get: {
        tags: ["Analytics"],
        summary: "Get aggregated analytics summary (admin/editor only)",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "days", in: "query", schema: { type: "integer", default: 30 } }],
        responses: { "200": { description: "Summary" } },
      },
    },

    "/search": {
      get: {
        tags: ["Search"],
        summary: "Global search across projects, blog, certificates, skills, and experience",
        parameters: [
          {
            name: "q",
            in: "query",
            required: true,
            schema: { type: "string", minLength: 2 },
            description: "Search query (minimum 2 characters)",
          },
        ],
        responses: {
          "200": {
            description: "Array of search results from all content types",
            content: {
              "application/json": {
                schema: {
                  allOf: [
                    { $ref: "#/components/schemas/SuccessResponse" },
                    {
                      properties: {
                        data: {
                          type: "array",
                          items: {
                            type: "object",
                            properties: {
                              kind: { type: "string", enum: ["project", "blog", "certificate", "skill", "experience"] },
                              id: { type: "string" },
                              title: { type: "string" },
                              excerpt: { type: "string" },
                              href: { type: "string" },
                              tags: { type: "array", items: { type: "string" } },
                            },
                          },
                        },
                      },
                    },
                  ],
                },
              },
            },
          },
          "400": { description: "Query too short (< 2 chars)" },
        },
      },
    },

    "/settings": {
      get: { tags: ["Settings"], summary: "Get public site settings", responses: { "200": { description: "Site settings" } } },
      patch: {
        tags: ["Settings"],
        summary: "Update site settings (admin only)",
        security: [{ bearerAuth: [] }],
        responses: { "200": { description: "Updated" } },
      },
    },

    "/admin/dashboard": {
      get: {
        tags: ["Admin"],
        summary: "Aggregated counts and analytics for the admin dashboard",
        security: [{ bearerAuth: [] }],
        responses: { "200": { description: "Dashboard stats" } },
      },
    },
    "/admin/users": {
      get: {
        tags: ["Admin"],
        summary: "List all users (admin only)",
        security: [{ bearerAuth: [] }],
        responses: { "200": { description: "Users" } },
      },
    },
    "/admin/users/{id}/role": {
      patch: {
        tags: ["Admin"],
        summary: "Change a user's role (admin only; cannot demote self)",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: { "200": { description: "Role updated" }, "400": { description: "Cannot demote own account" } },
      },
    },
    "/admin/users/{id}": {
      delete: {
        tags: ["Admin"],
        summary: "Deactivate (soft-delete) a user account (admin only; cannot deactivate self)",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: { "200": { description: "User deactivated" }, "400": { description: "Cannot deactivate own account" } },
      },
    },
  },
};
