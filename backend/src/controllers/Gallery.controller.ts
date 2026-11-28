import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess, buildPaginationMeta } from "../utils/apiResponse";
import { galleryService } from "../services/Gallery.service";
import { parseListQuery, buildEqualityFilters } from "../utils/queryHelpers";

export const listGallery = asyncHandler(async (req: Request, res: Response) => {
  const query = parseListQuery(req, "-order,-createdAt");
  const filters = buildEqualityFilters(req, ["mediaType", "relatedProject"]);
  const { items, total } = await galleryService.list(filters, query);
  sendSuccess(res, items, 200, undefined, buildPaginationMeta(query.page, query.limit, total));
});

export const getGalleryItemById = asyncHandler(async (req: Request, res: Response) => {
  const item = await galleryService.getById(req.params.id);
  sendSuccess(res, item);
});

export const createGalleryItem = asyncHandler(async (req: Request, res: Response) => {
  const item = await galleryService.create(req.body, req.user!.id);
  sendSuccess(res, item, 201, "Gallery item added");
});

export const updateGalleryItem = asyncHandler(async (req: Request, res: Response) => {
  const item = await galleryService.update(req.params.id, req.body, req.user!.id);
  sendSuccess(res, item, 200, "Gallery item updated");
});

export const deleteGalleryItem = asyncHandler(async (req: Request, res: Response) => {
  await galleryService.softDelete(req.params.id);
  sendSuccess(res, null, 200, "Gallery item deleted");
});
