import { educationService } from "@/services/education.service";
import { experienceService } from "@/services/experience.service";
import { skillsService } from "@/services/skills.service";
import { AboutContent } from "@/components/AboutContent";
import { SkillsSection } from "@/components/SkillsSection";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { EducationTimeline } from "@/components/EducationTimeline";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Education, experience, and skills — Aman Tyagi, full-stack developer and AI engineer.",
};

export default async function AboutPage() {
  const [education, experience, skillsGrouped] = await Promise.all([
    educationService.list().catch(() => []),
    experienceService.list().catch(() => []),
    skillsService.getGrouped().catch(() => ({})),
  ]);

  return (
    <div className="pt-16">
      <AboutContent />
      <SkillsSection grouped={skillsGrouped} />
      <ExperienceTimeline items={experience} />
      <EducationTimeline items={education} />
    </div>
  );
}
