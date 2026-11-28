import { blogRepository } from "../repositories/Blog.repository";
import { slugify } from "../utils/slugify";
import { NotFoundError } from "../utils/AppError";
import { CreateBlogInput, UpdateBlogInput } from "../validators/blog.validator";
import { ParsedListQuery } from "../utils/queryHelpers";
import { IBlog } from "../models/Blog.model";

export class BlogService {
  async list(filter: Record<string, unknown>, query: ParsedListQuery) {
    return blogRepository.list(filter, query);
  }

  async getById(id: string): Promise<IBlog> {
    const blog = await blogRepository.findById(id);
    if (!blog) throw new NotFoundError("Blog post");
    return blog;
  }

  async getBySlugAndIncrementViews(slug: string): Promise<IBlog> {
    const blog = await blogRepository.findBySlug(slug);
    if (!blog) throw new NotFoundError("Blog post");
    await blogRepository.incrementViews(blog.id);
    blog.views += 1;
    return blog;
  }

  /**
   * Guarded variants for public routes: an unpublished post is treated
   * as not found for anyone who isn't an admin/editor, so drafts can't
   * be read (or have their view count bumped) via a guessed id/slug.
   */
  async getPublicById(id: string, viewerRole?: "admin" | "editor" | "visitor"): Promise<IBlog> {
    const blog = await this.getById(id);
    this.assertVisible(blog, viewerRole);
    return blog;
  }

  async getPublicBySlugAndIncrementViews(
    slug: string,
    viewerRole?: "admin" | "editor" | "visitor"
  ): Promise<IBlog> {
    const blog = await blogRepository.findBySlug(slug);
    if (!blog) throw new NotFoundError("Blog post");
    this.assertVisible(blog, viewerRole);
    await blogRepository.incrementViews(blog.id);
    blog.views += 1;
    return blog;
  }

  private assertVisible(blog: IBlog, viewerRole?: "admin" | "editor" | "visitor"): void {
    const canSeeDrafts = viewerRole === "admin" || viewerRole === "editor";
    if (!blog.isPublished && !canSeeDrafts) {
      throw new NotFoundError("Blog post");
    }
  }

  async create(data: CreateBlogInput, userId: string): Promise<IBlog> {
    const slug = await this.resolveUniqueSlug(data.slug || data.title);
    const publishedAt = data.isPublished ? new Date() : null;
    return blogRepository.create({
      ...data,
      slug,
      publishedAt,
      createdBy: userId,
      updatedBy: userId,
    } as Partial<IBlog>);
  }

  async update(id: string, data: UpdateBlogInput, userId: string): Promise<IBlog> {
    const existing = await this.getById(id);

    let slug = existing.slug;
    if (data.slug || data.title) {
      const desiredSlug = data.slug || data.title || existing.title;
      slug = await this.resolveUniqueSlug(desiredSlug, id, slugify(desiredSlug) === existing.slug);
    }

    const publishedAt =
      data.isPublished && !existing.isPublished ? new Date() : existing.publishedAt;

    const updated = await blogRepository.updateById(id, {
      ...data,
      slug,
      publishedAt,
      updatedBy: userId,
    } as Partial<IBlog>);
    if (!updated) throw new NotFoundError("Blog post");
    return updated;
  }

  async softDelete(id: string): Promise<void> {
    const result = await blogRepository.softDeleteById(id);
    if (!result) throw new NotFoundError("Blog post");
  }

  private async resolveUniqueSlug(source: string, excludeId?: string, skipIfUnchanged = false): Promise<string> {
    const base = slugify(source);
    if (skipIfUnchanged) return base;

    let candidate = base;
    let suffix = 2;
    while (await blogRepository.slugExists(candidate, excludeId)) {
      candidate = `${base}-${suffix}`;
      suffix += 1;
    }
    return candidate;
  }
}

export const blogService = new BlogService();
