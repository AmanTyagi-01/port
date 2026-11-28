import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess } from "../utils/apiResponse";
import { analyticsService } from "../services/Analytics.service";

export const recordEvent = asyncHandler(async (req: Request, res: Response) => {
  // Recorded fire-and-forget from the client; this endpoint intentionally
  // stays lightweight and never blocks the page on analytics.
  await analyticsService.recordEvent(req.body);
  sendSuccess(res, null, 202);
});

export const getSummary = asyncHandler(async (req: Request, res: Response) => {
  const days = req.query.days ? parseInt(String(req.query.days), 10) : 30;
  const summary = await analyticsService.getSummary(days);
  sendSuccess(res, summary);
});
