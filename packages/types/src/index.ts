/**
 * @portfolio-os/types — shared TypeScript types used by both the
 * Next.js frontend (apps/web) and the Express backend. When you add
 * a field to a Mongoose model, add it here too so the frontend picks
 * it up without a manual sync.
 */

/* ── Auth & Users ────────────────────────────────────────────── */
export type UserRole = "admin" | "editor" | "visitor";
export type ThemeId =
  | "cyberRed"
  | "auroraPurple"
  | "emeraldMatrix"
  | "oceanBlue"
  | "midnightGold"
  | "minimalWhite";

export interface AuthUser {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  resumeUrl?: string;
  socialLinks?: Record<string, string>;
  settings?: { theme: ThemeId; language: string; notifications: boolean };
}

/* ── Projects ────────────────────────────────────────────────── */
export type ProjectStatus = "draft" | "in-progress" | "completed" | "archived";
export type ProjectCategory =
  | "ai" | "web" | "mobile" | "iot" | "data" | "tooling" | "other";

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

/* ── Skills ──────────────────────────────────────────────────── */
export type SkillCategory =
  | "programming" | "frontend" | "backend" | "database"
  | "cloud" | "devops" | "ai" | "tools" | "soft-skills";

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

/* ── Certificates ────────────────────────────────────────────── */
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

/* ── Experience ──────────────────────────────────────────────── */
export type ExperienceType =
  | "internship" | "full-time" | "part-time"
  | "open-source" | "leadership" | "freelance";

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

/* ── Education ───────────────────────────────────────────────── */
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

/* ── Blog ────────────────────────────────────────────────────── */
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

/* ── Gallery ─────────────────────────────────────────────────── */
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

/* ── Contact ─────────────────────────────────────────────────── */
export interface ContactMessage {
  _id: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  status: "new" | "read" | "replied" | "archived";
  reply?: string;
  repliedAt?: string | null;
  createdAt: string;
}

export interface ContactFormInput {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

/* ── Site Settings ───────────────────────────────────────────── */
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

/* ── Analytics ───────────────────────────────────────────────── */
export type AnalyticsEventType =
  | "page_view" | "project_click" | "resume_download"
  | "contact_submit" | "social_click" | "theme_change" | "search";

export interface AnalyticsEvent {
  type: AnalyticsEventType;
  path: string;
  visitorId: string;
  sessionId: string;
  country?: string;
  device?: string;
  browser?: string;
  os?: string;
  referrer?: string;
  metadata?: Record<string, unknown>;
}

export interface AnalyticsSummary {
  totalVisitors: number;
  totalPageViews: number;
  totalResumeDownloads: number;
  topCountries: { country: string; count: number }[];
  topDevices: { device: string; count: number }[];
  topProjects: { path: string; count: number }[];
}

/* ── GitHub ──────────────────────────────────────────────────── */
export interface GitHubProfile {
  login: string;
  name: string | null;
  bio: string | null;
  avatarUrl: string;
  followers: number;
  following: number;
  publicRepos: number;
  htmlUrl: string;
}

export interface GitHubRepo {
  name: string;
  htmlUrl: string;
  description: string | null;
  stargazersCount: number;
  forksCount: number;
  language: string | null;
  pushedAt: string;
  fork: boolean;
}

/* ── API Envelope ────────────────────────────────────────────── */
export interface ApiSuccess<T> {
  success: true;
  data: T;
  message?: string;
  meta?: PaginationMeta;
}

export interface ApiError {
  success: false;
  error: { code: string; message: string; details?: unknown };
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

/* ── Search ──────────────────────────────────────────────────── */
export type SearchResultKind =
  | "project" | "certificate" | "skill" | "blog" | "experience";

export interface SearchResult {
  kind: SearchResultKind;
  id: string;
  title: string;
  excerpt: string;
  href: string;
  tags?: string[];
}
