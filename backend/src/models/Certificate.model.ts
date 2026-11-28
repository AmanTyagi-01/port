import { Schema, model, Document, Model } from "mongoose";
import { auditFieldsPlugin, softDeletePlugin, SoftDeletable } from "./plugins";

export interface ICertificate extends Document, SoftDeletable {
  title: string;
  organization: string;
  credentialId?: string;
  issueDate: Date;
  expiryDate?: Date | null;
  skills: string[];
  image: string;
  verificationUrl?: string;
  category: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const certificateSchema = new Schema<ICertificate>(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    organization: { type: String, required: true, trim: true, maxlength: 150 },
    credentialId: { type: String, default: "" },
    issueDate: { type: Date, required: true },
    expiryDate: { type: Date, default: null },
    skills: { type: [String], default: [], index: true },
    image: { type: String, required: true },
    verificationUrl: { type: String, default: "" },
    category: { type: String, default: "general", index: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

certificateSchema.index({ title: "text", organization: "text", skills: "text" });

certificateSchema.plugin(auditFieldsPlugin);
certificateSchema.plugin(softDeletePlugin);

export const Certificate: Model<ICertificate> = model<ICertificate>("Certificate", certificateSchema);
