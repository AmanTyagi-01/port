import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess, buildPaginationMeta } from "../utils/apiResponse";
import { experienceService } from "../services/Experience.service";
import { parseListQuery, buildEqualityFilters } from "../utils/queryHelpers";

export const listExperience = asyncHandler(async (req: Request, res: Response) => {
  const query = parseListQuery(req, "-startDate");
  const filters = buildEqualityFilters(req, ["type"]);
  const { items, total } = await experienceService.list(filters, query);
  sendSuccess(res, items, 200, undefined, buildPaginationMeta(query.page, query.limit, total));
});

export const getExperienceById = asyncHandler(async (req: Request, res: Response) => {
  const exp = await experienceService.getById(req.params.id);
  sendSuccess(res, exp);
});

export const createExperience = asyncHandler(async (req: Request, res: Response) => {
  const exp = await experienceService.create(req.body, req.user!.id);
  sendSuccess(res, exp, 201, "Experience added");
});

export const updateExperience = asyncHandler(async (req: Request, res: Response) => {
  const exp = await experienceService.update(req.params.id, req.body, req.user!.id);
  sendSuccess(res, exp, 200, "Experience updated");
});

export const deleteExperience = asyncHandler(async (req: Request, res: Response) => {
  await experienceService.softDelete(req.params.id);
  sendSuccess(res, null, 200, "Experience deleted");
});
