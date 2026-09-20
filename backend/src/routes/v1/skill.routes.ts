import { Router } from "express";
import * as skillController from "../../controllers/Skill.controller";
import { validate } from "../../middleware/validate.middleware";
import { protect, restrictTo } from "../../middleware/auth.middleware";
import { createSkillSchema, updateSkillSchema } from "../../validators/skill.validator";

const router = Router();

router.get("/", skillController.listSkills);
router.get("/grouped", skillController.listSkillsGrouped);
router.get("/:id", skillController.getSkillById);

router.post(
  "/",
  protect(),
  restrictTo("admin", "editor"),
  validate(createSkillSchema),
  skillController.createSkill
);
router.patch(
  "/:id",
  protect(),
  restrictTo("admin", "editor"),
  validate(updateSkillSchema),
  skillController.updateSkill
);
router.delete("/:id", protect(), restrictTo("admin"), skillController.deleteSkill);

export default router;
