import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess } from "../utils/apiResponse";
import { authService } from "../services/Auth.service";
import { userRepository } from "../repositories/User.repository";
import { env, isProd } from "../config/env";
import { durationToMs } from "../utils/jwt";
import { logger } from "../config/logger";
import { recordAuditEvent } from "../utils/auditLog";
import { issueCsrfCookie, CSRF_COOKIE_NAME } from "../middleware/csrf.middleware";
import { RegisterInput, LoginInput, ChangePasswordInput } from "../validators/auth.validator";
import { UnauthorizedError, NotFoundError, AppError } from "../utils/AppError";

const REFRESH_COOKIE_NAME = env.REFRESH_TOKEN_COOKIE_NAME;

function setRefreshCookie(res: Response, token: string) {
  res.cookie(REFRESH_COOKIE_NAME, token, {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
    maxAge: durationToMs(env.JWT_REFRESH_EXPIRES_IN),
    path: "/api/v1/auth",
  });
}

function clearRefreshCookie(res: Response) {
  res.clearCookie(REFRESH_COOKIE_NAME, { path: "/api/v1/auth", secure: isProd, sameSite: isProd ? "none" : "lax" });
  res.clearCookie(CSRF_COOKIE_NAME, { path: "/api/v1/auth", secure: isProd, sameSite: isProd ? "none" : "lax" });
}

export const register = asyncHandler(async (req: Request, res: Response) => {
  const { name, email, password } = req.body as RegisterInput;
  const { user, tokens } = await authService.register(name, email, password);
  setRefreshCookie(res, tokens.refreshToken);
  issueCsrfCookie(res);
  sendSuccess(res, { user: user.toSafeJSON(), accessToken: tokens.accessToken }, 201, "Account created successfully");
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body as LoginInput;
  try {
    const { user, tokens } = await authService.login(email, password);
    setRefreshCookie(res, tokens.refreshToken);
    issueCsrfCookie(res);
    await recordAuditEvent("login_success", { userId: user.id, email: user.email, req });
    sendSuccess(res, { user: user.toSafeJSON(), accessToken: tokens.accessToken }, 200, "Login successful");
  } catch (err) {
    await recordAuditEvent("login_failure", { email, req, meta: { reason: err instanceof AppError ? err.code : "unknown" } });
    throw err;
  }
});

export const refresh = asyncHandler(async (req: Request, res: Response) => {
  const tokenFromCookie = req.cookies?.[REFRESH_COOKIE_NAME] as string | undefined;
  const tokenFromBody = (req.body as { refreshToken?: string })?.refreshToken;
  const refreshToken = tokenFromCookie ?? tokenFromBody;

  if (!refreshToken) {
    throw new UnauthorizedError("Refresh token missing");
  }

  const tokens = await authService.refresh(refreshToken);
  setRefreshCookie(res, tokens.refreshToken);
  issueCsrfCookie(res);
  sendSuccess(res, { accessToken: tokens.accessToken }, 200);
});

export const logout = asyncHandler(async (req: Request, res: Response) => {
  clearRefreshCookie(res);
  await recordAuditEvent("logout", { userId: req.user?.id, req });
  sendSuccess(res, null, 200, "Logged out successfully");
});

export const logoutAll = asyncHandler(async (req: Request, res: Response) => {
  await authService.revokeAllSessions(req.user!.id);
  clearRefreshCookie(res);
  await recordAuditEvent("logout_all", { userId: req.user!.id, req });
  sendSuccess(res, null, 200, "Logged out of all sessions");
});

export const changePassword = asyncHandler(async (req: Request, res: Response) => {
  const { currentPassword, newPassword } = req.body as ChangePasswordInput;
  await authService.changePassword(req.user!.id, currentPassword, newPassword);
  clearRefreshCookie(res);
  await recordAuditEvent("password_change", { userId: req.user!.id, req });
  sendSuccess(res, null, 200, "Password changed. Please log in again.");
});

export const forgotPassword = asyncHandler(async (req: Request, res: Response) => {
  const { email } = req.body as { email: string };
  const resetToken = await authService.requestPasswordReset(email);

  await recordAuditEvent("password_reset_requested", { email, req });

  if (resetToken) {
    logger.info({ email }, "Password reset token generated (would be emailed)");
  }

  sendSuccess(res, null, 200, "If an account exists for this email, a reset link has been sent.");
});

export const resetPassword = asyncHandler(async (req: Request, res: Response) => {
  const { token, newPassword } = req.body as { token: string; newPassword: string };
  await authService.resetPassword(token, newPassword);
  await recordAuditEvent("password_reset_completed", { req });
  sendSuccess(res, null, 200, "Password has been reset. Please log in.");
});

export const me = asyncHandler(async (req: Request, res: Response) => {
  const user = await userRepository.findById(req.user!.id);
  if (!user) throw new NotFoundError("User");
  sendSuccess(res, user.toSafeJSON());
});
