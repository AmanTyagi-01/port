import pino from "pino";
import { env, isProd } from "./env";

/**
 * Structured logger. In production this emits JSON lines suitable for
 * log aggregators (Datadog, CloudWatch, etc). In development it prints
 * human-readable, colorized output via pino-pretty if available.
 */
export const logger = pino({
  level: env.LOG_LEVEL,
  base: { service: "portfolio-os-api" },
  timestamp: pino.stdTimeFunctions.isoTime,
  transport: isProd
    ? undefined
    : {
        target: "pino-pretty",
        options: {
          colorize: true,
          translateTime: "HH:MM:ss",
          ignore: "pid,hostname",
        },
      },
});

export type Logger = typeof logger;
