import { Router } from "express";
import * as certificateController from "../../controllers/Certificate.controller";
import { validate } from "../../middleware/validate.middleware";
import { protect, restrictTo } from "../../middleware/auth.middleware";
import { createCertificateSchema, updateCertificateSchema } from "../../validators/certificate.validator";

const router = Router();

router.get("/", certificateController.listCertificates);
router.get("/:id", certificateController.getCertificateById);

router.post(
  "/",
  protect(),
  restrictTo("admin", "editor"),
  validate(createCertificateSchema),
  certificateController.createCertificate
);
router.patch(
  "/:id",
  protect(),
  restrictTo("admin", "editor"),
  validate(updateCertificateSchema),
  certificateController.updateCertificate
);
router.delete("/:id", protect(), restrictTo("admin"), certificateController.deleteCertificate);

export default router;
