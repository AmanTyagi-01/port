import { Schema, model, Document, Model } from "mongoose";
import bcrypt from "bcryptjs";

export type UserRole = "admin" | "editor" | "visitor";

export interface ISocialLinks {
  github?: string;
  linkedin?: string;
  twitter?: string;
  instagram?: string;
  leetcode?: string;
  website?: string;
}

export interface IUserSettings {
  theme: string;
  language: string;
  notifications: boolean;
}

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  avatar?: string;
  resumeUrl?: string;
  socialLinks: ISocialLinks;
  settings: IUserSettings;
  isEmailVerified: boolean;
  emailVerificationToken?: string | null;
  passwordResetToken?: string | null;
  passwordResetExpires?: Date | null;
  refreshTokenVersion: number;
  failedLoginAttempts: number;
  lockedUntil: Date | null;
  isDeleted: boolean;
  deletedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  comparePassword(candidate: string): Promise<boolean>;
  toSafeJSON(): Partial<IUser>;
}

const socialLinksSchema = new Schema<ISocialLinks>(
  {
    github: { type: String, default: "" },
    linkedin: { type: String, default: "" },
    twitter: { type: String, default: "" },
    instagram: { type: String, default: "" },
    leetcode: { type: String, default: "" },
    website: { type: String, default: "" },
  },
  { _id: false }
);

const userSettingsSchema = new Schema<IUserSettings>(
  {
    theme: { type: String, default: "auroraPurple" },
    language: { type: String, default: "en" },
    notifications: { type: Boolean, default: true },
  },
  { _id: false }
);

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid email address"],
      index: true,
    },
    password: { type: String, required: true, minlength: 8, select: false },
    role: { type: String, enum: ["admin", "editor", "visitor"], default: "visitor", index: true },
    avatar: { type: String, default: "" },
    resumeUrl: { type: String, default: "" },
    socialLinks: { type: socialLinksSchema, default: () => ({}) },
    settings: { type: userSettingsSchema, default: () => ({}) },
    isEmailVerified: { type: Boolean, default: false },
    emailVerificationToken: { type: String, default: null, select: false },
    passwordResetToken: { type: String, default: null, select: false },
    passwordResetExpires: { type: Date, default: null, select: false },
    // Bumped on logout-all / password change to invalidate all
    // previously issued refresh tokens at once.
    refreshTokenVersion: { type: Number, default: 0, select: false },
    failedLoginAttempts: { type: Number, default: 0, select: false },
    lockedUntil: { type: Date, default: null, select: false },
    isDeleted: { type: Boolean, default: false, index: true },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.pre(["find", "findOne"], function (this: { getFilter: () => Record<string, unknown>; where: (f: Record<string, unknown>) => void }) {
  const filter = this.getFilter();
  if (!("isDeleted" in filter)) {
    this.where({ isDeleted: { $ne: true } });
  }
});

userSchema.methods.comparePassword = async function (candidate: string): Promise<boolean> {
  return bcrypt.compare(candidate, this.password);
};

userSchema.methods.toSafeJSON = function (): Partial<IUser> {
  const obj = this.toObject({ versionKey: false });
  delete obj.password;
  delete obj.emailVerificationToken;
  delete obj.passwordResetToken;
  delete obj.passwordResetExpires;
  delete obj.refreshTokenVersion;
  return obj;
};

export const User: Model<IUser> = model<IUser>("User", userSchema);
