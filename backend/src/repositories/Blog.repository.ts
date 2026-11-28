import { BaseRepository } from "./BaseRepository";
import { Blog, IBlog } from "../models/Blog.model";

export class BlogRepository extends BaseRepository<IBlog> {
  constructor() {
    super(Blog);
  }

  async findBySlug(slug: string) {
    return this.model.findOne({ slug: slug.toLowerCase() });
  }

  async slugExists(slug: string, excludeId?: string) {
    const filter: Record<string, unknown> = { slug: slug.toLowerCase() };
    if (excludeId) filter._id = { $ne: excludeId };
    return this.exists(filter);
  }

  async incrementViews(id: string) {
    return this.model.findByIdAndUpdate(id, { $inc: { views: 1 } }, { new: true });
  }
}

export const blogRepository = new BlogRepository();
