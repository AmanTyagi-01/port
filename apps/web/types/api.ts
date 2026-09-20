export interface ApiSuccess<T> {
  success: true;
  data: T;
  message?: string;
  meta?: PaginationMeta;
}

export interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
}

export type ApiResponse<T> = ApiSuccess<T> | ApiError;

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export type ThemeId = "cyberRed" | "auroraPurple" | "emeraldMatrix" | "oceanBlue" | "midnightGold" | "minimalWhite";

export interface ProjectMedia {
  thumbnail: string;
  banner?: string;
  gallery: string[];
  video?: string;
}

export interface ProjectLinks {
  github?: string;
  liveDemo?: string;
}

export interface ProjectDetails {
  architecture?: string;
  database?: string;
  workflow?: string;
  api?: string;
  challenges?: string;
  solutions?: string;
  futureScope?: string;
}

export type ProjectStatus = "draft" | "in-progress" | "completed" | "archived";
export type ProjectCategory = "ai" | "web" | "mobile" | "iot" | "data" | "tooling" | "other";

export interface Project {
  _id: string;
  title: string;
  slug: string;
  description: string;
  media: ProjectMedia;
  links: ProjectLinks;
  techStack: string[];
  category: ProjectCategory;
  status: ProjectStatus;
  details: ProjectDetails;
  features: string[];
  tags: string[];
  version: string;
  completionPercent: number;
  isFeatured: boolean;
  order: number;
  timeline?: { startedAt?: string; completedAt?: string };
  createdAt: string;
  updatedAt: string;
}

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

export interface Skill {
  _id: string;
  name: string;
  category: SkillCategory;
  icon?: string;
  yearsExperience: number;
  proficiency: number;
  order: number;
}

export type SkillsGrouped = Record<string, Skill[]>;

export interface Certificate {
  _id: string;
  title: string;
  organization: string;
  credentialId?: string;
  issueDate: string;
  expiryDate?: string | null;
  skills: string[];
  image: string;
  verificationUrl?: string;
  category: string;
  order: number;
}

export type ExperienceType = "internship" | "full-time" | "part-time" | "open-source" | "leadership" | "freelance";

export interface Experience {
  _id: string;
  company: string;
  role: string;
  type: ExperienceType;
  location: string;
  isRemote: boolean;
  startDate: string;
  endDate?: string | null;
  isCurrent: boolean;
  responsibilities: string[];
  achievements: string[];
  techStack: string[];
  certificateUrl?: string;
  companyLogo?: string;
  order: number;
}

export interface Education {
  _id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  location: string;
  startDate: string;
  endDate?: string | null;
  isCurrent: boolean;
  grade?: string;
  description?: string;
  logo?: string;
  order: number;
}

export interface BlogPost {
  _id: string;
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
  publishedAt?: string | null;
  createdAt: string;
}

export interface GalleryItem {
  _id: string;
  title: string;
  description?: string;
  mediaType: "image" | "video";
  url: string;
  thumbnail?: string;
  tags: string[];
  order: number;
}

export interface SiteSettings {
  siteName: string;
  tagline: string;
  defaultTheme: ThemeId;
  maintenanceMode: boolean;
  seo: {
    metaTitle: string;
    metaDescription: string;
    ogImage: string;
    twitterHandle: string;
  };
  socialLinks: Record<string, string>;
  contactEmail: string;
  resumeUrl: string;
  githubUsername: string;
}

export interface AuthUser {
  _id: string;
  name: string;
  email: string;
  role: "admin" | "editor" | "visitor";
  avatar?: string;
  resumeUrl?: string;
}
