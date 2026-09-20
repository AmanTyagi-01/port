import { Schema, model, Document, Model } from "mongoose";
import { auditFieldsPlugin, softDeletePlugin, SoftDeletable } from "./plugins";

export type ExperienceType = "internship" | "full-time" | "part-time" | "open-source" | "leadership" | "freelance";

export interface IExperience extends Document, SoftDeletable {
  company: string;
  role: string;
  type: ExperienceType;
  location: string;
  isRemote: boolean;
  startDate: Date;
  endDate?: Date | null;
  isCurrent: boolean;
  responsibilities: string[];
  achievements: string[];
  techStack: string[];
  certificateUrl?: string;
  companyLogo?: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const experienceSchema = new Schema<IExperience>(
  {
    company: { type: String, required: true, trim: true, maxlength: 150 },
    role: { type: String, required: true, trim: true, maxlength: 150 },
    type: {
      type: String,
      enum: ["internship", "full-time", "part-time", "open-source", "leadership", "freelance"],
      default: "internship",
      index: true,
    },
    location: { type: String, default: "" },
    isRemote: { type: Boolean, default: false },
    startDate: { type: Date, required: true },
    endDate: { type: Date, default: null },
    isCurrent: { type: Boolean, default: false },
    responsibilities: { type: [String], default: [] },
    achievements: { type: [String], default: [] },
    techStack: { type: [String], default: [], index: true },
    certificateUrl: { type: String, default: "" },
    companyLogo: { type: String, default: "" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

experienceSchema.plugin(auditFieldsPlugin);
experienceSchema.plugin(softDeletePlugin);

export const Experience: Model<IExperience> = model<IExperience>("Experience", experienceSchema);
