import { Router } from "express";
import * as analyticsController from "../../controllers/Analytics.controller";
import { validate } from "../../middleware/validate.middleware";
import { protect, restrictTo } from "../../middleware/auth.middleware";
import { recordEventSchema } from "../../validators/analytics.validator";

const router = Router();

// Public: the frontend pings this on page views, project clicks, etc.
router.post("/events", validate(recordEventSchema), analyticsController.recordEvent);

// Admin-only dashboard summary.
router.get("/summary", protect(), restrictTo("admin", "editor"), analyticsController.getSummary);

export default router;
