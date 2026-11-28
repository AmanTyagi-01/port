import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess, buildPaginationMeta } from "../utils/apiResponse";
import { educationService } from "../services/Education.service";
import { parseListQuery } from "../utils/queryHelpers";

export const listEducation = asyncHandler(async (req: Request, res: Response) => {
  const query = parseListQuery(req, "-startDate");
  const { items, total } = await educationService.list({}, query);
  sendSuccess(res, items, 200, undefined, buildPaginationMeta(query.page, query.limit, total));
});

export const getEducationById = asyncHandler(async (req: Request, res: Response) => {
  const edu = await educationService.getById(req.params.id);
  sendSuccess(res, edu);
});

export const createEducation = asyncHandler(async (req: Request, res: Response) => {
  const edu = await educationService.create(req.body, req.user!.id);
  sendSuccess(res, edu, 201, "Education added");
});

export const updateEducation = asyncHandler(async (req: Request, res: Response) => {
  const edu = await educationService.update(req.params.id, req.body, req.user!.id);
  sendSuccess(res, edu, 200, "Education updated");
});

export const deleteEducation = asyncHandler(async (req: Request, res: Response) => {
  await educationService.softDelete(req.params.id);
  sendSuccess(res, null, 200, "Education deleted");
});
