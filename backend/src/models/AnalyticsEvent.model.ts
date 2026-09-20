import { Schema, model, Document, Model } from "mongoose";

export type AnalyticsEventType =
  | "page_view"
  | "project_click"
  | "resume_download"
  | "contact_submit"
  | "social_click"
  | "theme_change"
  | "search";

export interface IAnalyticsEvent extends Document {
  type: AnalyticsEventType;
  path: string;
  visitorId: string;
  sessionId: string;
  country?: string;
  device?: string;
  browser?: string;
  os?: string;
  referrer?: string;
  metadata?: Record<string, unknown>;
  createdAt: Date;
}

const analyticsEventSchema = new Schema<IAnalyticsEvent>(
  {
    type: {
      type: String,
      enum: ["page_view", "project_click", "resume_download", "contact_submit", "social_click", "theme_change", "search"],
      required: true,
      index: true,
    },
    path: { type: String, default: "" },
    visitorId: { type: String, required: true, index: true },
    sessionId: { type: String, required: true, index: true },
    country: { type: String, default: "" },
    device: { type: String, default: "" },
    browser: { type: String, default: "" },
    os: { type: String, default: "" },
    referrer: { type: String, default: "" },
    metadata: { type: Schema.Types.Mixed, default: {} },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

// Analytics events are append-only and queried by time range + type.
analyticsEventSchema.index({ type: 1, createdAt: -1 });

export const AnalyticsEvent: Model<IAnalyticsEvent> = model<IAnalyticsEvent>(
  "AnalyticsEvent",
  analyticsEventSchema
);
