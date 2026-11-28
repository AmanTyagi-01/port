import { Router } from "express";
import * as settingsController from "../../controllers/Settings.controller";
import { validate } from "../../middleware/validate.middleware";
import { protect, restrictTo } from "../../middleware/auth.middleware";
import { updateSettingsSchema } from "../../validators/settings.validator";

const router = Router();

// Public: the frontend needs this to render theme defaults, social links, etc.
router.get("/", settingsController.getSettings);

router.patch(
  "/",
  protect(),
  restrictTo("admin"),
  validate(updateSettingsSchema),
  settingsController.updateSettings
);

export default router;
