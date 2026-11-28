import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess } from "../utils/apiResponse";
import { adminService } from "../services/Admin.service";

export const getDashboardStats = asyncHandler(async (_req: Request, res: Response) => {
  const stats = await adminService.getDashboardStats();
  sendSuccess(res, stats);
});

export const listUsers = asyncHandler(async (_req: Request, res: Response) => {
  const users = await adminService.listUsers();
  sendSuccess(res, users.map((u) => u.toSafeJSON()));
});

export const updateUserRole = asyncHandler(async (req: Request, res: Response) => {
  const user = await adminService.updateUserRole(req.params.id, req.body.role, req.user!.id);
  sendSuccess(res, user.toSafeJSON(), 200, "User role updated");
});

export const deactivateUser = asyncHandler(async (req: Request, res: Response) => {
  await adminService.deactivateUser(req.params.id, req.user!.id);
  sendSuccess(res, null, 200, "User deactivated");
});
