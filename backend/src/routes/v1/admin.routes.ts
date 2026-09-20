import { Router } from "express";
import * as adminController from "../../controllers/Admin.controller";
import { validate } from "../../middleware/validate.middleware";
import { protect, restrictTo } from "../../middleware/auth.middleware";
import { updateUserRoleSchema } from "../../validators/admin.validator";

const router = Router();

// Everything under /admin requires an authenticated admin.
router.use(protect(), restrictTo("admin"));

router.get("/dashboard", adminController.getDashboardStats);
router.get("/users", adminController.listUsers);
router.patch("/users/:id/role", validate(updateUserRoleSchema), adminController.updateUserRole);
router.delete("/users/:id", adminController.deactivateUser);

export default router;
