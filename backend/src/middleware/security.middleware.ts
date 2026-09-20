import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";
import { env, isProd } from "../config/env";

/**
 * This API is primarily a JSON backend consumed by a separate
 * Next.js frontend (which has its own CSP — see
 * apps/web/next.config.mjs), so these directives mainly matter for
 * the one HTML surface this server renders itself: the Swagger docs
 * UI at /api/docs, which needs inline script/style to function.
 */
export const helmetMiddleware = helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" },
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'"],
      fontSrc: ["'self'", "data:"],
      objectSrc: ["'none'"],
      frameAncestors: ["'none'"],
      ...(isProd ? { upgradeInsecureRequests: [] } : {}),
    },
  },
});

export const corsMiddleware = cors({
  origin: env.CLIENT_URL.split(",").map((s) => s.trim()),
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "X-CSRF-Token"],
});

/** General API rate limiter — applied to all routes. */
export const apiRateLimiter = rateLimit({
  windowMs: env.RATE_LIMIT_WINDOW_MS,
  limit: env.RATE_LIMIT_MAX,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: { code: "TOO_MANY_REQUESTS", message: "Too many requests, please try again later" },
  },
});

/** Stricter limiter for auth endpoints (login/register/refresh) to slow brute-force attempts. */
export const authRateLimiter = rateLimit({
  windowMs: env.RATE_LIMIT_WINDOW_MS,
  limit: env.AUTH_RATE_LIMIT_MAX,
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  message: {
    success: false,
    error: { code: "TOO_MANY_AUTH_ATTEMPTS", message: "Too many authentication attempts, please try again later" },
  },
});

/** Even stricter limiter for the public contact form, to deter spam. */
export const contactRateLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: { code: "TOO_MANY_MESSAGES", message: "Too many messages sent. Please try again later." },
  },
});
