import { projectRepository } from "../repositories/Project.repository";
import { certificateRepository } from "../repositories/Certificate.repository";
import { experienceRepository } from "../repositories/Experience.repository";
import { blogRepository } from "../repositories/Blog.repository";
import { contactMessageRepository } from "../repositories/ContactMessage.repository";
import { analyticsEventRepository } from "../repositories/AnalyticsEvent.repository";
import { userRepository } from "../repositories/User.repository";
import { NotFoundError, BadRequestError } from "../utils/AppError";
import { UserRole } from "../models/User.model";

export class AdminService {
  /** Aggregated counts for the admin dashboard's landing view. */
  async getDashboardStats() {
    const since30d = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

    const [
      totalProjects,
      featuredProjects,
      totalCertificates,
      totalExperience,
      totalBlogs,
      publishedBlogs,
      newMessages,
      totalMessages,
      analyticsSummary,
    ] = await Promise.all([
      projectRepository.count(),
      projectRepository.count({ isFeatured: true }),
      certificateRepository.count(),
      experienceRepository.count(),
      blogRepository.count(),
      blogRepository.count({ isPublished: true }),
      contactMessageRepository.countByStatus("new"),
      contactMessageRepository.count(),
      analyticsEventRepository.getSummary(since30d),
    ]);

    return {
      content: {
        totalProjects,
        featuredProjects,
        totalCertificates,
        totalExperience,
        totalBlogs,
        publishedBlogs,
      },
      messages: { newMessages, totalMessages },
      analytics: analyticsSummary,
    };
  }

  async listUsers() {
    return userRepository.findMany({});
  }

  async updateUserRole(userId: string, role: UserRole, requestingAdminId: string) {
    if (userId === requestingAdminId && role !== "admin") {
      throw new BadRequestError("You cannot demote your own account");
    }
    const user = await userRepository.updateById(userId, { role });
    if (!user) throw new NotFoundError("User");
    return user;
  }

  async deactivateUser(userId: string, requestingAdminId: string) {
    if (userId === requestingAdminId) {
      throw new BadRequestError("You cannot deactivate your own account");
    }
    const user = await userRepository.softDeleteById(userId);
    if (!user) throw new NotFoundError("User");
    return user;
  }
}

export const adminService = new AdminService();
