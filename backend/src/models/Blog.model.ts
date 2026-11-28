import { Schema, model, Document, Model } from "mongoose";
import { auditFieldsPlugin, softDeletePlugin, SoftDeletable } from "./plugins";

export interface IBlog extends Document, SoftDeletable {
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  tags: string[];
  thumbnail: string;
  readTimeMinutes: number;
  views: number;
  likes: number;
  isPublished: boolean;
  publishedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const blogSchema = new Schema<IBlog>(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    content: { type: String, required: true },
    excerpt: { type: String, default: "", maxlength: 300 },
    tags: { type: [String], default: [], index: true },
    thumbnail: { type: String, default: "" },
    readTimeMinutes: { type: Number, default: 1, min: 1 },
    views: { type: Number, default: 0 },
    likes: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: false, index: true },
    publishedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

blogSchema.index({ title: "text", content: "text", tags: "text" });

blogSchema.plugin(auditFieldsPlugin);
blogSchema.plugin(softDeletePlugin);

export const Blog: Model<IBlog> = model<IBlog>("Blog", blogSchema);
