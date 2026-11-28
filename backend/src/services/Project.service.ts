import { projectRepository } from "../repositories/Project.repository";
import { slugify } from "../utils/slugify";
import { NotFoundError } from "../utils/AppError";
import { CreateProjectInput, UpdateProjectInput } from "../validators/project.validator";
import { ParsedListQuery } from "../utils/queryHelpers";
import { IProject } from "../models/Project.model";

export class ProjectService {
  async list(filter: Record<string, unknown>, query: ParsedListQuery) {
    return projectRepository.list(filter, query);
  }

  async getById(id: string): Promise<IProject> {
    const project = await projectRepository.findById(id);
    if (!project) throw new NotFoundError("Project");
    return project;
  }

  async getBySlug(slug: string): Promise<IProject> {
    const project = await projectRepository.findBySlug(slug);
    if (!project) throw new NotFoundError("Project");
    return project;
  }

  /**
   * Same lookups as above, but throw NotFoundError (rather than leaking
   * existence via a 403) when the project is a draft and the caller is
   * not an authenticated admin/editor. Used on the public detail routes.
   */
  async getPublicById(id: string, viewerRole?: "admin" | "editor" | "visitor"): Promise<IProject> {
    const project = await this.getById(id);
    this.assertVisible(project, viewerRole);
    return project;
  }

  async getPublicBySlug(slug: string, viewerRole?: "admin" | "editor" | "visitor"): Promise<IProject> {
    const project = await this.getBySlug(slug);
    this.assertVisible(project, viewerRole);
    return project;
  }

  private assertVisible(project: IProject, viewerRole?: "admin" | "editor" | "visitor"): void {
    const canSeeDrafts = viewerRole === "admin" || viewerRole === "editor";
    if (project.status === "draft" && !canSeeDrafts) {
      throw new NotFoundError("Project");
    }
  }

  async getFeatured(limit?: number) {
    return projectRepository.findFeatured(limit);
  }

  async create(data: CreateProjectInput, userId: string): Promise<IProject> {
    const slug = await this.resolveUniqueSlug(data.slug || data.title);
    return projectRepository.create({
      ...data,
      slug,
      createdBy: userId,
      updatedBy: userId,
    } as Partial<IProject>);
  }

  async update(id: string, data: UpdateProjectInput, userId: string): Promise<IProject> {
    const existing = await this.getById(id);

    let slug = existing.slug;
    if (data.slug || data.title) {
      const desiredSlug = data.slug || data.title || existing.title;
      slug = await this.resolveUniqueSlug(desiredSlug, id, slugify(desiredSlug) === existing.slug);
    }

    const updated = await projectRepository.updateById(id, {
      ...data,
      slug,
      updatedBy: userId,
    } as Partial<IProject>);
    if (!updated) throw new NotFoundError("Project");
    return updated;
  }

  async softDelete(id: string): Promise<void> {
    const result = await projectRepository.softDeleteById(id);
    if (!result) throw new NotFoundError("Project");
  }

  async hardDelete(id: string): Promise<void> {
    const result = await projectRepository.deleteById(id);
    if (!result) throw new NotFoundError("Project");
  }

  /**
   * Ensures slug uniqueness by appending -2, -3, etc. on collision.
   * `skipIfUnchanged` avoids treating a document's own current slug
   * as a "collision" against itself during partial updates.
   */
  private async resolveUniqueSlug(source: string, excludeId?: string, skipIfUnchanged = false): Promise<string> {
    const base = slugify(source);
    if (skipIfUnchanged) return base;

    let candidate = base;
    let suffix = 2;
    while (await projectRepository.slugExists(candidate, excludeId)) {
      candidate = `${base}-${suffix}`;
      suffix += 1;
    }
    return candidate;
  }
}

export const projectService = new ProjectService();
