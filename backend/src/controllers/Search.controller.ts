import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess } from "../utils/apiResponse";
import { searchService } from "../services/Search.service";
import { BadRequestError } from "../utils/AppError";

export const search = asyncHandler(async (req: Request, res: Response) => {
  const q = typeof req.query.q === "string" ? req.query.q.trim() : "";
  if (!q || q.length < 2) {
    throw new BadRequestError('Query param "q" must be at least 2 characters');
  }
  const results = await searchService.search(q);
  sendSuccess(res, results);
});
