import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { CertificatesSection } from "@/components/sections/CertificatesSection";
import { ResumeSection } from "@/components/sections/ResumeSection";
import { BlogSection } from "@/components/sections/BlogSection";
import { GitHubSection } from "@/components/sections/GitHubSection";
import { ContactSection } from "@/components/sections/ContactSection";

import { projectsService } from "@/services/projects.service";
import { githubService } from "@/services/github.service";
import { educationService } from "@/services/education.service";
import { experienceService } from "@/services/experience.service";
import { skillsService } from "@/services/skills.service";
import { certificatesService } from "@/services/certificates.service";
import { blogService } from "@/services/blog.service";

export const revalidate = 60;

export default async function HomePage() {
  // Fetch real data in parallel; all wrapped in catch so the page never crashes
  // if backend API is cold or GitHub is unauthenticated/rate-limited
  const [
    projectsRes,
    githubProfile,
    githubRepos,
    education,
    experience,
    skillsGrouped,
    certificates,
    blogRes,
  ] = await Promise.all([
    projectsService.list({ limit: 6 }).catch(() => ({ items: [] })),
    githubService.getProfile().catch(() => null),
    githubService.getRepos().catch(() => []),
    educationService.list().catch(() => []),
    experienceService.list().catch(() => []),
    skillsService.getGrouped().catch(() => ({})),
    certificatesService.list().catch(() => []),
    blogService.list({ limit: 6 }).catch(() => ({ items: [] })),
  ]);

  return (
    <div className="flex flex-col w-full selection:bg-[#00ff88] selection:text-black">
      {/* 01 — HOME / HERO */}
      <HeroSection />

      {/* 02 — ABOUT (Watermark 01) */}
      <AboutSection />

      {/* 03 — EDUCATION (Watermark 02) */}
      <EducationSection items={education} />

      {/* 04 — SKILLS (Watermark 03) */}
      <SkillsSection grouped={skillsGrouped} />

      {/* 05 — EXPERIENCE (Watermark 04) */}
      <ExperienceSection items={experience} />

      {/* 06 — PROJECTS (Watermark 05) */}
      <ProjectsSection projects={projectsRes?.items} />

      {/* 07 — CERTIFICATES (Watermark 06) */}
      <CertificatesSection items={certificates} />

      {/* 08 — RESUME (Watermark 07) */}
      <ResumeSection />

      {/* 09 — BLOG (Watermark 08) */}
      <BlogSection posts={blogRes?.items} />

      {/* 10 — GITHUB (Watermark 09) */}
      <GitHubSection profile={githubProfile} repos={githubRepos} />

      {/* 11 — CONTACT (Watermark 10) */}
      <ContactSection />
    </div>
  );
}
