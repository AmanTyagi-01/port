import { Schema, model, Document, Model } from "mongoose";
import { auditFieldsPlugin, softDeletePlugin, SoftDeletable } from "./plugins";

export interface IEducation extends Document, SoftDeletable {
  institution: string;
  degree: string;
  fieldOfStudy: string;
  location: string;
  startDate: Date;
  endDate?: Date | null;
  isCurrent: boolean;
  grade?: string;
  description?: string;
  logo?: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const educationSchema = new Schema<IEducation>(
  {
    institution: { type: String, required: true, trim: true, maxlength: 200 },
    degree: { type: String, required: true, trim: true, maxlength: 150 },
    fieldOfStudy: { type: String, default: "" },
    location: { type: String, default: "" },
    startDate: { type: Date, required: true },
    endDate: { type: Date, default: null },
    isCurrent: { type: Boolean, default: false },
    grade: { type: String, default: "" },
    description: { type: String, default: "", maxlength: 1000 },
    logo: { type: String, default: "" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

educationSchema.plugin(auditFieldsPlugin);
educationSchema.plugin(softDeletePlugin);

export const Education: Model<IEducation> = model<IEducation>("Education", educationSchema);
