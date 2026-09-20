import { Router } from "express";
import * as searchController from "../../controllers/Search.controller";

const router = Router();

/**
 * GET /search?q=nexus
 * Searches projects, blog, certificates, skills, and experience simultaneously.
 * Public — no auth required. Results exclude drafts and unpublished content.
 */
router.get("/", searchController.search);

export default router;
