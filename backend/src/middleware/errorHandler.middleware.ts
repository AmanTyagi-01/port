import { Request, Response, NextFunction } from "express";
import { MongoServerError } from "mongodb";
import mongoose from "mongoose";
import { AppError } from "../utils/AppError";
import { logger } from "../config/logger";
import { isProd } from "../config/env";

interface ErrorResponseBody {
  success: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
    stack?: string;
  };
}

/**
 * Translates known error types (Mongoose validation/cast errors,
 * MongoDB duplicate-key errors, JWT errors, our own AppError
 * hierarchy) into a consistent response shape. Anything unrecognized
 * is logged with full detail and returned to the client as a generic
 * 500 — operational details never leak to callers in production.
 */
export function errorHandler(err: unknown, req: Request, res: Response, _next: NextFunction): void {
  let statusCode = 500;
  let code = "INTERNAL_SERVER_ERROR";
  let message = "Something went wrong";
  let details: unknown;

  if (err instanceof AppError) {
    statusCode = err.statusCode;
    code = err.code;
    message = err.message;
    details = err.details;
  } else if (err instanceof mongoose.Error.ValidationError) {
    statusCode = 422;
    code = "VALIDATION_ERROR";
    message = "Validation failed";
    details = Object.fromEntries(
      Object.entries(err.errors).map(([key, value]) => [key, value.message])
    );
  } else if (err instanceof mongoose.Error.CastError) {
    statusCode = 400;
    code = "INVALID_ID";
    message = `Invalid value for field "${err.path}"`;
  } else if (isMongoDuplicateKeyError(err)) {
    statusCode = 409;
    code = "DUPLICATE_KEY";
    const field = Object.keys(err.keyPattern ?? {})[0] ?? "field";
    message = `A record with this ${field} already exists`;
  } else if (err instanceof Error && err.name === "JsonWebTokenError") {
    statusCode = 401;
    code = "INVALID_TOKEN";
    message = "Invalid authentication token";
  } else if (err instanceof Error && err.name === "TokenExpiredError") {
    statusCode = 401;
    code = "TOKEN_EXPIRED";
    message = "Authentication token has expired";
  }

  const isUnexpected = statusCode >= 500;
  logger[isUnexpected ? "error" : "warn"](
    {
      err,
      method: req.method,
      url: req.originalUrl,
      statusCode,
      userId: req.user?.id,
    },
    message
  );

  const body: ErrorResponseBody = {
    success: false,
    error: { code, message, details },
  };

  if (!isProd && err instanceof Error) {
    body.error.stack = err.stack;
  }

  res.status(statusCode).json(body);
}

function isMongoDuplicateKeyError(err: unknown): err is MongoServerError & { keyPattern?: Record<string, number> } {
  return Boolean(err && typeof err === "object" && (err as { code?: number }).code === 11000);
}

export function notFoundHandler(req: Request, res: Response): void {
  res.status(404).json({
    success: false,
    error: {
      code: "ROUTE_NOT_FOUND",
      message: `Cannot ${req.method} ${req.originalUrl}`,
    },
  });
}
