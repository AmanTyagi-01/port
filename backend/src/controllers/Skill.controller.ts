import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess, buildPaginationMeta } from "../utils/apiResponse";
import { skillService } from "../services/Skill.service";
import { parseListQuery, buildEqualityFilters } from "../utils/queryHelpers";

export const listSkills = asyncHandler(async (req: Request, res: Response) => {
  const query = parseListQuery(req, "category,order");
  const filters = buildEqualityFilters(req, ["category"]);
  const { items, total } = await skillService.list(filters, query);
  sendSuccess(res, items, 200, undefined, buildPaginationMeta(query.page, query.limit, total));
});

export const listSkillsGrouped = asyncHandler(async (_req: Request, res: Response) => {
  const grouped = await skillService.listGrouped();
  sendSuccess(res, grouped);
});

export const getSkillById = asyncHandler(async (req: Request, res: Response) => {
  const skill = await skillService.getById(req.params.id);
  sendSuccess(res, skill);
});

export const createSkill = asyncHandler(async (req: Request, res: Response) => {
  const skill = await skillService.create(req.body, req.user!.id);
  sendSuccess(res, skill, 201, "Skill added");
});

export const updateSkill = asyncHandler(async (req: Request, res: Response) => {
  const skill = await skillService.update(req.params.id, req.body, req.user!.id);
  sendSuccess(res, skill, 200, "Skill updated");
});

export const deleteSkill = asyncHandler(async (req: Request, res: Response) => {
  await skillService.softDelete(req.params.id);
  sendSuccess(res, null, 200, "Skill deleted");
});
