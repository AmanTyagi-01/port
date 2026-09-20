import { describe, it, expect, beforeAll, afterAll, beforeEach } from "vitest";
import request from "supertest";
import { createApp } from "../../src/app";
import { setupTestDatabase, teardownTestDatabase, clearTestDatabase } from "../setup";

const app = createApp();

describe("Auth + Projects integration", () => {
  beforeAll(async () => {
    await setupTestDatabase();
  });

  afterAll(async () => {
    await teardownTestDatabase();
  });

  beforeEach(async () => {
    await clearTestDatabase();
  });

  it("registers the first user as admin", async () => {
    const res = await request(app).post("/api/v1/auth/register").send({
      name: "Aman Tyagi",
      email: "admin@test.dev",
      password: "Password123",
    });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.user.role).toBe("admin");
    expect(res.body.data.accessToken).toBeTruthy();
    expect(res.body.data.user.password).toBeUndefined();
  });

  it("registers a second user as visitor, not admin", async () => {
    await request(app).post("/api/v1/auth/register").send({
      name: "First User",
      email: "first@test.dev",
      password: "Password123",
    });
    const res = await request(app).post("/api/v1/auth/register").send({
      name: "Second User",
      email: "second@test.dev",
      password: "Password123",
    });

    expect(res.body.data.user.role).toBe("visitor");
  });

  it("rejects duplicate email registration with 409", async () => {
    const payload = { name: "Dup", email: "dup@test.dev", password: "Password123" };
    await request(app).post("/api/v1/auth/register").send(payload);
    const res = await request(app).post("/api/v1/auth/register").send(payload);

    expect(res.status).toBe(409);
    expect(res.body.error.code).toBe("CONFLICT");
  });

  it("logs in with correct credentials and rejects incorrect ones", async () => {
    await request(app).post("/api/v1/auth/register").send({
      name: "Login Test",
      email: "login@test.dev",
      password: "Password123",
    });

    const good = await request(app).post("/api/v1/auth/login").send({
      email: "login@test.dev",
      password: "Password123",
    });
    expect(good.status).toBe(200);
    expect(good.body.data.accessToken).toBeTruthy();

    const bad = await request(app).post("/api/v1/auth/login").send({
      email: "login@test.dev",
      password: "WrongPassword",
    });
    expect(bad.status).toBe(401);
  });

  it("rejects project creation without auth, and allows it for an admin", async () => {
    const register = await request(app).post("/api/v1/auth/register").send({
      name: "Admin",
      email: "projectadmin@test.dev",
      password: "Password123",
    });
    const accessToken = register.body.data.accessToken;

    const unauthorized = await request(app).post("/api/v1/projects").send({
      title: "Test Project",
      description: "A project description long enough to pass validation.",
      media: { thumbnail: "https://example.com/thumb.png" },
    });
    expect(unauthorized.status).toBe(401);

    const authorized = await request(app)
      .post("/api/v1/projects")
      .set("Authorization", `Bearer ${accessToken}`)
      .send({
        title: "Test Project",
        description: "A project description long enough to pass validation.",
        media: { thumbnail: "https://example.com/thumb.png" },
      });
    expect(authorized.status).toBe(201);
    expect(authorized.body.data.slug).toBe("test-project");
  });

  it("hides draft projects from public detail lookups but shows them to admins", async () => {
    const register = await request(app).post("/api/v1/auth/register").send({
      name: "Admin",
      email: "draftadmin@test.dev",
      password: "Password123",
    });
    const accessToken = register.body.data.accessToken;

    const created = await request(app)
      .post("/api/v1/projects")
      .set("Authorization", `Bearer ${accessToken}`)
      .send({
        title: "Secret Draft",
        status: "draft",
        description: "A project description long enough to pass validation.",
        media: { thumbnail: "https://example.com/thumb.png" },
      });
    const slug = created.body.data.slug;

    const publicLookup = await request(app).get(`/api/v1/projects/slug/${slug}`);
    expect(publicLookup.status).toBe(404);

    const adminLookup = await request(app)
      .get(`/api/v1/projects/slug/${slug}`)
      .set("Authorization", `Bearer ${accessToken}`);
    expect(adminLookup.status).toBe(200);
  });

  it("refreshes an access token using the refresh cookie", async () => {
    const agent = request.agent(app);
    await agent.post("/api/v1/auth/register").send({
      name: "Refresh Test",
      email: "refresh@test.dev",
      password: "Password123",
    });

    const refreshRes = await agent.post("/api/v1/auth/refresh");
    expect(refreshRes.status).toBe(200);
    expect(refreshRes.body.data.accessToken).toBeTruthy();
  });
});
