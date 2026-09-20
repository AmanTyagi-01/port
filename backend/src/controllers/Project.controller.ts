import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess, buildPaginationMeta } from "../utils/apiResponse";
import { projectService } from "../services/Project.service";
import { parseListQuery, buildSearchFilter, buildEqualityFilters } from "../utils/queryHelpers";

export const listProjects = asyncHandler(async (req: Request, res: Response) => {
  const query = parseListQuery(req, "-order,-createdAt");
  const filters = {
    ...buildEqualityFilters(req, ["category", "status", "isFeatured"]),
    ...buildSearchFilter(query.search, ["title", "description", "tags"]),
  };

  // Public (unauthenticated) callers only ever see non-draft projects.
  if (!req.user || req.user.role === "visitor") {
    filters.status = { $ne: "draft" };
  }

  const { items, total } = await projectService.list(filters, query);
  sendSuccess(res, items, 200, undefined, buildPaginationMeta(query.page, query.limit, total));
});

export const getFeaturedProjects = asyncHandler(async (req: Request, res: Response) => {
  const limit = req.query.limit ? parseInt(String(req.query.limit), 10) : undefined;
  const projects = await projectService.getFeatured(limit);
  sendSuccess(res, projects);
});

export const getProjectBySlug = asyncHandler(async (req: Request, res: Response) => {
  const project = await projectService.getPublicBySlug(req.params.slug, req.user?.role);
  sendSuccess(res, project);
});

export const getProjectById = asyncHandler(async (req: Request, res: Response) => {
  const project = await projectService.getPublicById(req.params.id, req.user?.role);
  sendSuccess(res, project);
});

export const createProject = asyncHandler(async (req: Request, res: Response) => {
  const project = await projectService.create(req.body, req.user!.id);
  sendSuccess(res, project, 201, "Project created");
});

export const updateProject = asyncHandler(async (req: Request, res: Response) => {
  const project = await projectService.update(req.params.id, req.body, req.user!.id);
  sendSuccess(res, project, 200, "Project updated");
});

export const deleteProject = asyncHandler(async (req: Request, res: Response) => {
  await projectService.softDelete(req.params.id);
  sendSuccess(res, null, 200, "Project deleted");
});
