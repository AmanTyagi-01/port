import { Schema, model, Document, Model } from "mongoose";

export type AuditEventType =
  | "login_success"
  | "login_failure"
  | "logout"
  | "logout_all"
  | "password_change"
  | "password_reset_requested"
  | "password_reset_completed"
  | "role_changed"
  | "user_deactivated";

export interface IAuditLog extends Document {
  event: AuditEventType;
  userId?: string;
  email?: string;
  ip?: string;
  userAgent?: string;
  meta?: Record<string, unknown>;
  createdAt: Date;
}

/**
 * Append-only security event log. Deliberately minimal — event type,
 * who, from where, when, plus a small non-secret `meta` bag. NEVER
 * store passwords, tokens, or reset tokens here — see
 * utils/auditLog.ts, the single write path, which only accepts the
 * fields defined in this schema.
 */
const auditLogSchema = new Schema<IAuditLog>({
  event: {
    type: String,
    required: true,
    enum: [
      "login_success",
      "login_failure",
      "logout",
      "logout_all",
      "password_change",
      "password_reset_requested",
      "password_reset_completed",
      "role_changed",
      "user_deactivated",
    ],
    index: true,
  },
  userId: { type: String, index: true },
  email: { type: String },
  ip: { type: String },
  userAgent: { type: String },
  meta: { type: Schema.Types.Mixed },
  createdAt: { type: Date, default: Date.now, index: true },
});

export const AuditLog: Model<IAuditLog> = model<IAuditLog>("AuditLog", auditLogSchema);
