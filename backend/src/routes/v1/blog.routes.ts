import { Router } from "express";
import * as blogController from "../../controllers/Blog.controller";
import { validate } from "../../middleware/validate.middleware";
import { protect, restrictTo, attachUserIfPresent } from "../../middleware/auth.middleware";
import { createBlogSchema, updateBlogSchema } from "../../validators/blog.validator";

const router = Router();

router.get("/", attachUserIfPresent(), blogController.listBlogs);
router.get("/slug/:slug", attachUserIfPresent(), blogController.getBlogBySlug);
router.get("/:id", attachUserIfPresent(), blogController.getBlogById);

router.post(
  "/",
  protect(),
  restrictTo("admin", "editor"),
  validate(createBlogSchema),
  blogController.createBlog
);
router.patch(
  "/:id",
  protect(),
  restrictTo("admin", "editor"),
  validate(updateBlogSchema),
  blogController.updateBlog
);
router.delete("/:id", protect(), restrictTo("admin"), blogController.deleteBlog);

export default router;
