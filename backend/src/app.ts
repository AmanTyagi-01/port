import express, { Application, Request, Response } from "express";
import cookieParser from "cookie-parser";
import compression from "compression";
import morgan from "morgan";
import mongoSanitize from "express-mongo-sanitize";
import hpp from "hpp";
import swaggerUi from "swagger-ui-express";
import pinoHttp from "pino-http";

import { env, isProd } from "./config/env";
import { logger } from "./config/logger";
import { helmetMiddleware, corsMiddleware, apiRateLimiter } from "./middleware/security.middleware";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.middleware";
import v1Routes from "./routes/v1";
import { swaggerSpec } from "./docs/swagger";

export function createApp(): Application {
  const app = express();

  // Trust the first proxy hop (Render/Vercel/nginx) so secure cookies and
  // rate-limiting see the real client IP/protocol instead of the proxy's.
  app.set("trust proxy", 1);

  // --- Security ---
  app.use(helmetMiddleware);
  app.use(corsMiddleware);
  app.use(mongoSanitize()); // strips $ and . operators from user input to prevent NoSQL injection
  app.use(hpp()); // guards against HTTP parameter pollution (?role=admin&role=visitor)

  // --- Body parsing ---
  app.use(express.json({ limit: "1mb" }));
  app.use(express.urlencoded({ extended: true, limit: "1mb" }));
  app.use(cookieParser(env.COOKIE_SECRET));
  app.use(compression());

  // --- Logging ---
  app.use(pinoHttp({ logger, autoLogging: { ignore: (req) => req.url === "/health" } }));
  if (!isProd) {
    app.use(morgan("dev"));
  }

  // --- Rate limiting (applied globally; auth/contact routes layer stricter limiters) ---
  app.use(`/api/${env.API_VERSION}`, apiRateLimiter);

  // --- Health check (used by Docker/Render/uptime monitors) ---
  app.get("/health", (_req: Request, res: Response) => {
    res.status(200).json({ success: true, data: { status: "ok", uptime: process.uptime() } });
  });

  // --- API docs ---
  app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  app.get("/api/docs.json", (_req: Request, res: Response) => res.json(swaggerSpec));

  // --- Versioned API routes ---
  app.use(`/api/${env.API_VERSION}`, v1Routes);

  // --- 404 + centralized error handling (must be registered last) ---
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
