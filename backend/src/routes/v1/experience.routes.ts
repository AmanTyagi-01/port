import { Router } from "express";
import * as experienceController from "../../controllers/Experience.controller";
import { validate } from "../../middleware/validate.middleware";
import { protect, restrictTo } from "../../middleware/auth.middleware";
import { createExperienceSchema, updateExperienceSchema } from "../../validators/experience.validator";

const router = Router();

router.get("/", experienceController.listExperience);
router.get("/:id", experienceController.getExperienceById);

router.post(
  "/",
  protect(),
  restrictTo("admin", "editor"),
  validate(createExperienceSchema),
  experienceController.createExperience
);
router.patch(
  "/:id",
  protect(),
  restrictTo("admin", "editor"),
  validate(updateExperienceSchema),
  experienceController.updateExperience
);
router.delete("/:id", protect(), restrictTo("admin"), experienceController.deleteExperience);

export default router;
