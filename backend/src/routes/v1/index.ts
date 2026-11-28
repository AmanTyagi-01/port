import { Router } from "express";
import authRoutes from "./auth.routes";
import projectRoutes from "./project.routes";
import certificateRoutes from "./certificate.routes";
import experienceRoutes from "./experience.routes";
import educationRoutes from "./education.routes";
import skillRoutes from "./skill.routes";
import blogRoutes from "./blog.routes";
import galleryRoutes from "./gallery.routes";
import contactRoutes from "./contact.routes";
import analyticsRoutes from "./analytics.routes";
import settingsRoutes from "./settings.routes";
import adminRoutes from "./admin.routes";
import searchRoutes from "./search.routes";

const router = Router();

router.use("/auth", authRoutes);
router.use("/projects", projectRoutes);
router.use("/certificates", certificateRoutes);
router.use("/experience", experienceRoutes);
router.use("/education", educationRoutes);
router.use("/skills", skillRoutes);
router.use("/blog", blogRoutes);
router.use("/gallery", galleryRoutes);
router.use("/contact", contactRoutes);
router.use("/analytics", analyticsRoutes);
router.use("/settings", settingsRoutes);
router.use("/admin", adminRoutes);
router.use("/search", searchRoutes);

export default router;
