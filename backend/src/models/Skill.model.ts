import { Schema, model, Document, Model } from "mongoose";
import { auditFieldsPlugin, softDeletePlugin, SoftDeletable } from "./plugins";

export type SkillCategory =
  | "programming"
  | "frontend"
  | "backend"
  | "database"
  | "cloud"
  | "devops"
  | "ai"
  | "tools"
  | "soft-skills";

export interface ISkill extends Document, SoftDeletable {
  name: string;
  category: SkillCategory;
  icon?: string;
  yearsExperience: number;
  proficiency: number; // 0-100, drives the "progress" UI
  projectsUsedIn: Schema.Types.ObjectId[];
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const skillSchema = new Schema<ISkill>(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    category: {
      type: String,
      enum: ["programming", "frontend", "backend", "database", "cloud", "devops", "ai", "tools", "soft-skills"],
      required: true,
      index: true,
    },
    icon: { type: String, default: "" },
    yearsExperience: { type: Number, default: 0, min: 0 },
    proficiency: { type: Number, default: 50, min: 0, max: 100 },
    projectsUsedIn: [{ type: Schema.Types.ObjectId, ref: "Project" }],
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

skillSchema.index({ name: 1, category: 1 }, { unique: true });

skillSchema.plugin(auditFieldsPlugin);
skillSchema.plugin(softDeletePlugin);

export const Skill: Model<ISkill> = model<ISkill>("Skill", skillSchema);
