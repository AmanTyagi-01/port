import { Router } from "express";
import * as galleryController from "../../controllers/Gallery.controller";
import { validate } from "../../middleware/validate.middleware";
import { protect, restrictTo } from "../../middleware/auth.middleware";
import { createGallerySchema, updateGallerySchema } from "../../validators/gallery.validator";

const router = Router();

router.get("/", galleryController.listGallery);
router.get("/:id", galleryController.getGalleryItemById);

router.post(
  "/",
  protect(),
  restrictTo("admin", "editor"),
  validate(createGallerySchema),
  galleryController.createGalleryItem
);
router.patch(
  "/:id",
  protect(),
  restrictTo("admin", "editor"),
  validate(updateGallerySchema),
  galleryController.updateGalleryItem
);
router.delete("/:id", protect(), restrictTo("admin"), galleryController.deleteGalleryItem);

export default router;
