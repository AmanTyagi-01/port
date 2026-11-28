import { Schema, model, Document, Model } from "mongoose";
import { auditFieldsPlugin, softDeletePlugin, SoftDeletable } from "./plugins";

export type ProjectStatus = "draft" | "in-progress" | "completed" | "archived";
export type ProjectCategory = "ai" | "web" | "mobile" | "iot" | "data" | "tooling" | "other";

export interface IProjectMedia {
  thumbnail: string;
  banner?: string;
  gallery: string[];
  video?: string;
}

export interface IProjectLinks {
  github?: string;
  liveDemo?: string;
}

export interface IProjectDetails {
  architecture?: string;
  database?: string;
  workflow?: string;
  api?: string;
  challenges?: string;
  solutions?: string;
  futureScope?: string;
}

export interface IProject extends Document, SoftDeletable {
  title: string;
  slug: string;
  description: string;
  media: IProjectMedia;
  links: IProjectLinks;
  techStack: string[];
  category: ProjectCategory;
  status: ProjectStatus;
  details: IProjectDetails;
  features: string[];
  tags: string[];
  version: string;
  completionPercent: number;
  isFeatured: boolean;
  order: number;
  timeline: {
    startedAt?: Date;
    completedAt?: Date;
  };
  createdAt: Date;
  updatedAt: Date;
}

const mediaSchema = new Schema<IProjectMedia>(
  {
    thumbnail: { type: String, required: true },
    banner: { type: String, default: "" },
    gallery: { type: [String], default: [] },
    video: { type: String, default: "" },
  },
  { _id: false }
);

const linksSchema = new Schema<IProjectLinks>(
  {
    github: { type: String, default: "" },
    liveDemo: { type: String, default: "" },
  },
  { _id: false }
);

const detailsSchema = new Schema<IProjectDetails>(
  {
    architecture: { type: String, default: "" },
    database: { type: String, default: "" },
    workflow: { type: String, default: "" },
    api: { type: String, default: "" },
    challenges: { type: String, default: "" },
    solutions: { type: String, default: "" },
    futureScope: { type: String, default: "" },
  },
  { _id: false }
);

const projectSchema = new Schema<IProject>(
  {
    title: { type: String, required: true, trim: true, maxlength: 150 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    description: { type: String, required: true, maxlength: 2000 },
    media: { type: mediaSchema, required: true },
    links: { type: linksSchema, default: () => ({}) },
    techStack: { type: [String], default: [], index: true },
    category: {
      type: String,
      enum: ["ai", "web", "mobile", "iot", "data", "tooling", "other"],
      default: "other",
      index: true,
    },
    status: {
      type: String,
      enum: ["draft", "in-progress", "completed", "archived"],
      default: "draft",
      index: true,
    },
    details: { type: detailsSchema, default: () => ({}) },
    features: { type: [String], default: [] },
    tags: { type: [String], default: [], index: true },
    version: { type: String, default: "1.0.0" },
    completionPercent: { type: Number, default: 0, min: 0, max: 100 },
    isFeatured: { type: Boolean, default: false, index: true },
    order: { type: Number, default: 0 },
    timeline: {
      startedAt: { type: Date },
      completedAt: { type: Date },
    },
  },
  { timestamps: true }
);

projectSchema.index({ title: "text", description: "text", tags: "text" });

projectSchema.plugin(auditFieldsPlugin);
projectSchema.plugin(softDeletePlugin);

export const Project: Model<IProject> = model<IProject>("Project", projectSchema);
