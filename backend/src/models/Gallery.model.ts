import { Schema, model, Document, Model } from "mongoose";
import { auditFieldsPlugin, softDeletePlugin, SoftDeletable } from "./plugins";

export type GalleryMediaType = "image" | "video";

export interface IGallery extends Document, SoftDeletable {
  title: string;
  description?: string;
  mediaType: GalleryMediaType;
  url: string;
  thumbnail?: string;
  tags: string[];
  relatedProject?: Schema.Types.ObjectId;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const gallerySchema = new Schema<IGallery>(
  {
    title: { type: String, required: true, trim: true, maxlength: 150 },
    description: { type: String, default: "", maxlength: 500 },
    mediaType: { type: String, enum: ["image", "video"], default: "image" },
    url: { type: String, required: true },
    thumbnail: { type: String, default: "" },
    tags: { type: [String], default: [], index: true },
    relatedProject: { type: Schema.Types.ObjectId, ref: "Project", default: null },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

gallerySchema.plugin(auditFieldsPlugin);
gallerySchema.plugin(softDeletePlugin);

export const Gallery: Model<IGallery> = model<IGallery>("Gallery", gallerySchema);
