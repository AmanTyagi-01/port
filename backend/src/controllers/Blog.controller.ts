import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess, buildPaginationMeta } from "../utils/apiResponse";
import { blogService } from "../services/Blog.service";
import { parseListQuery, buildSearchFilter } from "../utils/queryHelpers";

export const listBlogs = asyncHandler(async (req: Request, res: Response) => {
  const query = parseListQuery(req, "-publishedAt");
  const filters: Record<string, unknown> = {
    ...buildSearchFilter(query.search, ["title", "content", "tags"]),
  };
  if (!req.user || req.user.role === "visitor") {
    filters.isPublished = true;
  }
  const { items, total } = await blogService.list(filters, query);
  sendSuccess(res, items, 200, undefined, buildPaginationMeta(query.page, query.limit, total));
});

export const getBlogBySlug = asyncHandler(async (req: Request, res: Response) => {
  const blog = await blogService.getPublicBySlugAndIncrementViews(req.params.slug, req.user?.role);
  sendSuccess(res, blog);
});

export const getBlogById = asyncHandler(async (req: Request, res: Response) => {
  const blog = await blogService.getPublicById(req.params.id, req.user?.role);
  sendSuccess(res, blog);
});

export const createBlog = asyncHandler(async (req: Request, res: Response) => {
  const blog = await blogService.create(req.body, req.user!.id);
  sendSuccess(res, blog, 201, "Blog post created");
});

export const updateBlog = asyncHandler(async (req: Request, res: Response) => {
  const blog = await blogService.update(req.params.id, req.body, req.user!.id);
  sendSuccess(res, blog, 200, "Blog post updated");
});

export const deleteBlog = asyncHandler(async (req: Request, res: Response) => {
  await blogService.softDelete(req.params.id);
  sendSuccess(res, null, 200, "Blog post deleted");
});
