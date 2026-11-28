import { BaseRepository } from "./BaseRepository";
import { Project, IProject } from "../models/Project.model";

export class ProjectRepository extends BaseRepository<IProject> {
  constructor() {
    super(Project);
  }

  async findBySlug(slug: string) {
    return this.model.findOne({ slug: slug.toLowerCase() });
  }

  async slugExists(slug: string, excludeId?: string) {
    const filter: Record<string, unknown> = { slug: slug.toLowerCase() };
    if (excludeId) filter._id = { $ne: excludeId };
    return this.exists(filter);
  }

  async findFeatured(limit = 6) {
    return this.model
      .find({ isFeatured: true, status: { $ne: "draft" } })
      .sort({ order: 1, createdAt: -1 })
      .limit(limit);
  }
}

export const projectRepository = new ProjectRepository();
