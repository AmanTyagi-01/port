import { Router } from "express";
import * as educationController from "../../controllers/Education.controller";
import { validate } from "../../middleware/validate.middleware";
import { protect, restrictTo } from "../../middleware/auth.middleware";
import { createEducationSchema, updateEducationSchema } from "../../validators/education.validator";

const router = Router();

router.get("/", educationController.listEducation);
router.get("/:id", educationController.getEducationById);

router.post(
  "/",
  protect(),
  restrictTo("admin", "editor"),
  validate(createEducationSchema),
  educationController.createEducation
);
router.patch(
  "/:id",
  protect(),
  restrictTo("admin", "editor"),
  validate(updateEducationSchema),
  educationController.updateEducation
);
router.delete("/:id", protect(), restrictTo("admin"), educationController.deleteEducation);

export default router;
