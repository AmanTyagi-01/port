import { Router } from "express";
import * as contactController from "../../controllers/Contact.controller";
import { validate } from "../../middleware/validate.middleware";
import { protect, restrictTo } from "../../middleware/auth.middleware";
import { contactRateLimiter } from "../../middleware/security.middleware";
import {
  submitContactMessageSchema,
  replyContactMessageSchema,
  updateContactStatusSchema,
} from "../../validators/contact.validator";

const router = Router();

// Public: anyone can submit the contact form, heavily rate-limited.
router.post(
  "/",
  contactRateLimiter,
  validate(submitContactMessageSchema),
  contactController.submitMessage
);

// Admin/editor only: inbox management.
router.get("/", protect(), restrictTo("admin", "editor"), contactController.listMessages);
router.get("/:id", protect(), restrictTo("admin", "editor"), contactController.getMessageById);
router.post(
  "/:id/reply",
  protect(),
  restrictTo("admin", "editor"),
  validate(replyContactMessageSchema),
  contactController.replyToMessage
);
router.patch(
  "/:id/status",
  protect(),
  restrictTo("admin", "editor"),
  validate(updateContactStatusSchema),
  contactController.updateMessageStatus
);
router.delete("/:id", protect(), restrictTo("admin"), contactController.deleteMessage);

export default router;
