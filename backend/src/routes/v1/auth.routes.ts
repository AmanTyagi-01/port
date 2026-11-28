import { Router } from "express";
import * as authController from "../../controllers/Auth.controller";
import { validate } from "../../middleware/validate.middleware";
import { protect } from "../../middleware/auth.middleware";
import { authRateLimiter } from "../../middleware/security.middleware";
import { requireCsrfToken } from "../../middleware/csrf.middleware";
import {
  registerSchema,
  loginSchema,
  changePasswordSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} from "../../validators/auth.validator";

const router = Router();

router.post("/register", authRateLimiter, validate(registerSchema), authController.register);
router.post("/login", authRateLimiter, validate(loginSchema), authController.login);
router.post("/refresh", authRateLimiter, requireCsrfToken(), authController.refresh);
router.post("/logout", requireCsrfToken(), authController.logout);
router.post("/logout-all", protect(), authController.logoutAll);
router.get("/me", protect(), authController.me);
router.patch(
  "/change-password",
  protect(),
  validate(changePasswordSchema),
  authController.changePassword
);
router.post(
  "/forgot-password",
  authRateLimiter,
  validate(forgotPasswordSchema),
  authController.forgotPassword
);
router.post(
  "/reset-password",
  authRateLimiter,
  validate(resetPasswordSchema),
  authController.resetPassword
);

export default router;
