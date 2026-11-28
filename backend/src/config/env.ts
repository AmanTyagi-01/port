import { z } from "zod";
import dotenv from "dotenv";
import { randomBytes } from "crypto";

dotenv.config();

/**
 * All environment variables are validated once at boot. If anything
 * required is missing or malformed, the process exits immediately
 * with a clear error instead of failing unpredictably later.
 */
const envSchema = z
  .object({
    NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
    PORT: z.coerce.number().default(5000),
    API_VERSION: z.string().default("v1"),
    CLIENT_URL: z.string().default("http://localhost:3000"),

    MONGODB_URI: z.string().min(1, "MONGODB_URI is required"),
    MONGODB_URI_TEST: z.string().optional(),

    JWT_ACCESS_SECRET: z.string().min(16, "JWT_ACCESS_SECRET must be at least 16 chars"),
    JWT_REFRESH_SECRET: z.string().min(16, "JWT_REFRESH_SECRET must be at least 16 chars"),
    JWT_ACCESS_EXPIRES_IN: z.string().default("15m"),
    JWT_REFRESH_EXPIRES_IN: z.string().default("30d"),

    // No default — a real secret is required in production. In
    // development, loadEnv() below generates a random one-time value
    // if this is left unset, so local setup still works without any
    // fixed value ever existing in source.
    COOKIE_SECRET: z.string().min(8).optional(),
    REFRESH_TOKEN_COOKIE_NAME: z.string().default("portfolio_os_refresh"),

    RATE_LIMIT_WINDOW_MS: z.coerce.number().default(900000),
    RATE_LIMIT_MAX: z.coerce.number().default(300),
    AUTH_RATE_LIMIT_MAX: z.coerce.number().default(20),

    CLOUDINARY_CLOUD_NAME: z.string().optional().default(""),
    CLOUDINARY_API_KEY: z.string().optional().default(""),
    CLOUDINARY_API_SECRET: z.string().optional().default(""),
    UPLOAD_PROVIDER: z.enum(["local", "cloudinary"]).default("local"),

    SEED_ADMIN_EMAIL: z.string().email().default("admin@amantyagi.dev"),
    // No default — see scripts/seed.ts. Required in production
    // (enforced below); a bootstrap admin password must never ship as
    // a known value in source.
    SEED_ADMIN_PASSWORD: z.string().min(8).optional(),
    SEED_ADMIN_NAME: z.string().default("Aman Tyagi"),

    LOG_LEVEL: z.enum(["fatal", "error", "warn", "info", "debug", "trace", "silent"]).default("info"),
  })
  .superRefine((data, ctx) => {
    if (data.NODE_ENV === "production") {
      if (!data.COOKIE_SECRET) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["COOKIE_SECRET"], message: "COOKIE_SECRET is required in production" });
      }
      if (!data.SEED_ADMIN_PASSWORD) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["SEED_ADMIN_PASSWORD"],
          message: "SEED_ADMIN_PASSWORD is required in production — set it explicitly before seeding the bootstrap admin",
        });
      }
    }
  });

type Env = Omit<z.infer<typeof envSchema>, "COOKIE_SECRET"> & { COOKIE_SECRET: string };

function loadEnv(): Env {
  const parsed = envSchema.safeParse(process.env);
  if (!parsed.success) {
    console.error("❌ Invalid environment configuration:");
    console.error(parsed.error.flatten().fieldErrors);
    process.exit(1);
  }

  const data = parsed.data;

  if (!data.COOKIE_SECRET) {
    data.COOKIE_SECRET = randomBytes(24).toString("hex");
    console.warn("⚠️  COOKIE_SECRET not set — generated a random development-only value for this process.");
  }

  return data as Env;
}

export const env = loadEnv();
export const isProd = env.NODE_ENV === "production";
export const isTest = env.NODE_ENV === "test";
