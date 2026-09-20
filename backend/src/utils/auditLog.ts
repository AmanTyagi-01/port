import { Request } from "express";
import { AuditLog, AuditEventType } from "../models/AuditLog.model";
import { logger } from "../config/logger";

interface AuditContext {
  userId?: string;
  email?: string;
  req?: Request;
  meta?: Record<string, unknown>;
}

/**
 * Single write path for security audit events — the only way to
 * write one is through this function's signature, which has no field
 * for a password/token/reset-token, so there's no way to accidentally
 * log one. Fire-and-forget: a logging failure must never break the
 * auth flow that triggered it.
 */
export async function recordAuditEvent(event: AuditEventType, ctx: AuditContext = {}): Promise<void> {
  try {
    await AuditLog.create({
      event,
      userId: ctx.userId,
      email: ctx.email,
      ip: ctx.req?.ip,
      userAgent: ctx.req?.headers["user-agent"],
      meta: ctx.meta,
    });
  } catch (err) {
    logger.error({ err, event }, "Failed to write audit log entry");
  }
}
