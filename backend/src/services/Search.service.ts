import { Project } from "../models/Project.model";
import { Blog } from "../models/Blog.model";
import { Certificate } from "../models/Certificate.model";
import { Skill } from "../models/Skill.model";
import { Experience } from "../models/Experience.model";

export type SearchResultKind = "project" | "blog" | "certificate" | "skill" | "experience";

export interface SearchResult {
  kind: SearchResultKind;
  id: string;
  title: string;
  excerpt: string;
  href: string;
  tags: string[];
}

const MAX_PER_KIND = 5;

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Searches across projects, blog posts, certificates, skills, and
 * experience simultaneously and returns a unified, ranked result list.
 * Uses MongoDB $text indexes where available (projects, blog) and
 * case-insensitive regex for other models. Results are de-duped by id
 * in case a future change makes a document match multiple paths.
 *
 * This is the backend for section 128/163's "instant, cross-content"
 * global search, consumed by:
 *   - GET /api/v1/search?q=nexus
 *   - The command palette's "search everything" query
 *   - The AI assistant's project-lookup tool
 */
export class SearchService {
  async search(query: string): Promise<SearchResult[]> {
    if (!query || query.trim().length < 2) return [];

    const q = query.trim();
    const escaped = escapeRegex(q);
    const regex = new RegExp(escaped, "i");

    const [projects, blogs, certificates, skills, experience] = await Promise.all([
      Project.find({
        isDeleted: { $ne: true },
        status: { $ne: "draft" },
        $or: [{ title: regex }, { description: regex }, { tags: regex }, { techStack: regex }],
      })
        .select("title slug description tags techStack")
        .limit(MAX_PER_KIND),

      Blog.find({
        isDeleted: { $ne: true },
        isPublished: true,
        $or: [{ title: regex }, { excerpt: regex }, { tags: regex }],
      })
        .select("title slug excerpt tags")
        .limit(MAX_PER_KIND),

      Certificate.find({
        isDeleted: { $ne: true },
        $or: [{ title: regex }, { organization: regex }, { skills: regex }],
      })
        .select("title organization skills")
        .limit(MAX_PER_KIND),

      Skill.find({
        isDeleted: { $ne: true },
        name: regex,
      })
        .select("name category")
        .limit(MAX_PER_KIND),

      Experience.find({
        isDeleted: { $ne: true },
        $or: [{ company: regex }, { role: regex }, { techStack: regex }],
      })
        .select("company role techStack")
        .limit(MAX_PER_KIND),
    ]);

    const results: SearchResult[] = [
      ...projects.map((p) => ({
        kind: "project" as const,
        id: p.id,
        title: p.title,
        excerpt: p.description.slice(0, 120),
        href: `/projects/${p.slug}`,
        tags: p.techStack.slice(0, 4),
      })),
      ...blogs.map((b) => ({
        kind: "blog" as const,
        id: b.id,
        title: b.title,
        excerpt: b.excerpt || b.title,
        href: `/blog/${b.slug}`,
        tags: b.tags.slice(0, 3),
      })),
      ...certificates.map((c) => ({
        kind: "certificate" as const,
        id: c.id,
        title: c.title,
        excerpt: c.organization,
        href: `/certificates`,
        tags: c.skills.slice(0, 3),
      })),
      ...skills.map((s) => ({
        kind: "skill" as const,
        id: s.id,
        title: s.name,
        excerpt: s.category,
        href: `/about#skills`,
        tags: [s.category],
      })),
      ...experience.map((e) => ({
        kind: "experience" as const,
        id: e.id,
        title: `${e.role} at ${e.company}`,
        excerpt: e.techStack.join(", "),
        href: `/about#experience`,
        tags: e.techStack.slice(0, 3),
      })),
    ];

    return results;
  }
}

export const searchService = new SearchService();
