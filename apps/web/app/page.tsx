import { ProjectFirstExperience } from "@/components/sections/ProjectFirstExperience";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { MarqueeStrip, ScrollProgress } from "@/components/Editorial";
import { AboutSection } from "@/components/sections/AboutSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { CertificatesSection } from "@/components/sections/CertificatesSection";
import { ResumeSection } from "@/components/sections/ResumeSection";
import { BlogSection } from "@/components/sections/BlogSection";
import { GitHubSection } from "@/components/sections/GitHubSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Scrollytelling } from "@/components/sections/Scrollytelling";
import { RealTimeProjects } from "@/components/sections/RealTimeProjects";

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
    githubProfile,
    githubRepos,
    education,
    experience,
    skillsGrouped,
    certificates,
    blogRes,
  ] = await Promise.all([
    githubService.getProfile().catch(() => null),
    githubService.getRepos().catch(() => []),
    educationService.list().catch(() => []),
    experienceService.list().catch(() => []),
    skillsService.getGrouped().catch(() => ({})),
    certificatesService.list().catch(() => []),
    blogService.list({ limit: 6 }).catch(() => ({ items: [] })),
  ]);

  return (
    <div className="flex flex-col w-full bg-[#050706] selection:bg-[#34C08D] selection:text-black">
      <ScrollProgress />
      {/* 01 — HOME / HERO */}
      <ProjectFirstExperience />

      <Scrollytelling />
      <MarqueeStrip items={["Full-Stack Developer", "Flutter", "AI Products", "Data Stories", "Open to Internships"]} />
      <AboutSection />
      <ProjectsSection />
      <RealTimeProjects />
      <MarqueeStrip dark={false} items={["Styllo", "CareerSwipe AI", "OpenIntel", "Retail Sales Analysis"]} />

      <SkillsSection grouped={skillsGrouped} />
      <ExperienceSection items={experience} />
      <EducationSection items={education} />
      <CertificatesSection items={certificates} />
      <ResumeSection />
      <BlogSection posts={blogRes?.items} />

      <GitHubSection profile={githubProfile} repos={githubRepos} />
      <MarqueeStrip items={["Let's Talk", "tyagiaman202@gmail.com", "Jaipur", "Open to Remote"]} />

      {/* 11 — CONTACT (Watermark 10) */}
      <ContactSection />
    </div>
  );
}
