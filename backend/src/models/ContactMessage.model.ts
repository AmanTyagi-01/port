import { Schema, model, Document, Model } from "mongoose";

export type ContactMessageStatus = "new" | "read" | "replied" | "archived";

export interface IContactMessage extends Document {
  name: string;
  email: string;
  subject?: string;
  message: string;
  status: ContactMessageStatus;
  reply?: string;
  repliedAt?: Date | null;
  ipAddress?: string;
  userAgent?: string;
  createdAt: Date;
  updatedAt: Date;
}

const contactMessageSchema = new Schema<IContactMessage>(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid email address"],
    },
    subject: { type: String, default: "", maxlength: 200 },
    message: { type: String, required: true, maxlength: 5000 },
    status: { type: String, enum: ["new", "read", "replied", "archived"], default: "new", index: true },
    reply: { type: String, default: "" },
    repliedAt: { type: Date, default: null },
    ipAddress: { type: String, default: "" },
    userAgent: { type: String, default: "" },
  },
  { timestamps: true }
);

contactMessageSchema.index({ name: "text", email: "text", message: "text" });

export const ContactMessage: Model<IContactMessage> = model<IContactMessage>(
  "ContactMessage",
  contactMessageSchema
);
