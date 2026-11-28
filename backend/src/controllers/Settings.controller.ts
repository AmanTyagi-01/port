import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess } from "../utils/apiResponse";
import { settingsService } from "../services/Settings.service";

export const getSettings = asyncHandler(async (_req: Request, res: Response) => {
  const settings = await settingsService.get();
  sendSuccess(res, settings);
});

export const updateSettings = asyncHandler(async (req: Request, res: Response) => {
  const settings = await settingsService.update(req.body);
  sendSuccess(res, settings, 200, "Settings updated");
});
