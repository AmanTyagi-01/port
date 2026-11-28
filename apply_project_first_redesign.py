from pathlib import Path

ROOT = Path(__file__).resolve().parent
WEB = ROOT / "apps" / "web"

component_source = Path(__file__).with_name("ProjectFirstExperience.tsx").read_text(encoding="utf-8")
target = WEB / "components" / "sections" / "ProjectFirstExperience.tsx"
target.parent.mkdir(parents=True, exist_ok=True)
target.write_text(component_source, encoding="utf-8")

page = WEB / "app" / "page.tsx"
text = page.read_text(encoding="utf-8")
text = text.replace(
    'import { HeroSection } from "@/components/sections/HeroSection";',
    'import { ProjectFirstExperience } from "@/components/sections/ProjectFirstExperience";'
)
text = text.replace('import { ProjectsSection } from "@/components/sections/ProjectsSection";\n', '')
text = text.replace('import { projectsService } from "@/services/projects.service";\n', '')
text = text.replace('    projectsRes,\n', '')
text = text.replace('    projectsService.list({ limit: 6 }).catch(() => ({ items: [] })),\n', '')
text = text.replace('      <HeroSection />', '      <ProjectFirstExperience />')
text = text.replace(
    '      {/* 06 — PROJECTS (Watermark 05) */}\n      <ProjectsSection projects={projectsRes?.items} />\n\n',
    ''
)
if 'ProjectFirstExperience' not in text or '<HeroSection />' in text:
    raise SystemExit("Could not safely update app/page.tsx; check its current contents.")
page.write_text(text, encoding="utf-8")

about = WEB / "components" / "sections" / "AboutSection.tsx"
text = about.read_text(encoding="utf-8")
replacements = {
    "I'm a B.Tech 2nd year student passionate about technology, problem solving and building products that make a real impact. I love exploring AI, web development, cloud and creating solutions for the real world.":
    "I'm a third-year B.Tech Computer Science student who enjoys turning practical problems into thoughtful digital products. I work across AI, mobile and full-stack development, and learn best by building, testing and improving real applications.",
    "I am a second-year Computer Science student passionate about the bridge between":
    "I am a third-year Computer Science student passionate about the bridge between",
}
for old, new in replacements.items():
    if old not in text:
        raise SystemExit(f"Expected AboutSection text not found: {old[:65]}...")
    text = text.replace(old, new)
about.write_text(text, encoding="utf-8")

print("Applied project-first homepage. Run your web workspace build to verify.")
