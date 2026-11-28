import { Router } from "express";
import * as projectController from "../../controllers/Project.controller";
import { validate } from "../../middleware/validate.middleware";
import { protect, restrictTo, attachUserIfPresent } from "../../middleware/auth.middleware";
import { createProjectSchema, updateProjectSchema } from "../../validators/project.validator";

const router = Router();

// Public read endpoints (optionally aware of an authenticated editor/admin,
// who can see draft projects too).
router.get("/", attachUserIfPresent(), projectController.listProjects);
router.get("/featured", projectController.getFeaturedProjects);
router.get("/slug/:slug", attachUserIfPresent(), projectController.getProjectBySlug);
router.get("/:id", attachUserIfPresent(), projectController.getProjectById);

// Admin/editor-only mutation endpoints.
router.post(
  "/",
  protect(),
  restrictTo("admin", "editor"),
  validate(createProjectSchema),
  projectController.createProject
);
router.patch(
  "/:id",
  protect(),
  restrictTo("admin", "editor"),
  validate(updateProjectSchema),
  projectController.updateProject
);
router.delete("/:id", protect(), restrictTo("admin"), projectController.deleteProject);

export default router;
