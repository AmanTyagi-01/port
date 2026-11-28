/**
 * Seed script — populates the database with realistic Portfolio OS
 * content (matching the actual frontend's NEXUS AI flagship project
 * and the real project list from spec section 95), plus an admin
 * account from SEED_ADMIN_* env vars.
 *
 * Usage:
 *   npm run seed            — seed the database (idempotent-ish: clears
 *                             collections it owns before inserting)
 *   npm run seed:destroy    — wipe all seeded collections, insert nothing
 */
import { connectDatabase, disconnectDatabase } from "../src/config/database";
import { logger } from "../src/config/logger";
import { env, isProd } from "../src/config/env";
import { randomBytes } from "crypto";
import { User } from "../src/models/User.model";
import { Project } from "../src/models/Project.model";
import { Certificate } from "../src/models/Certificate.model";
import { Experience } from "../src/models/Experience.model";
import { Education } from "../src/models/Education.model";
import { Skill } from "../src/models/Skill.model";
import { Blog } from "../src/models/Blog.model";
import { SiteSettings } from "../src/models/SiteSettings.model";

const isDestroyRun = process.argv.includes("--destroy");

async function destroy(): Promise<void> {
  await Promise.all([
    Project.deleteMany({}),
    Certificate.deleteMany({}),
    Experience.deleteMany({}),
    Education.deleteMany({}),
    Skill.deleteMany({}),
    Blog.deleteMany({}),
  ]);
  logger.info("All seeded collections cleared");
}

async function seedAdmin() {
  const existing = await User.findOne({ email: env.SEED_ADMIN_EMAIL });
  if (existing) {
    logger.info({ email: existing.email }, "Admin user already exists — skipping");
    return existing;
  }

  let password = env.SEED_ADMIN_PASSWORD;
  if (!password) {
    if (isProd) {
      throw new Error("SEED_ADMIN_PASSWORD is required in production and was not set.");
    }
    password = randomBytes(9).toString("base64").replace(/[+/=]/g, "").slice(0, 12) + "1Aa!";
    logger.warn({ password }, "SEED_ADMIN_PASSWORD not set — generated a one-time development password (shown once)");
  }

  const admin = await User.create({
    name: env.SEED_ADMIN_NAME,
    email: env.SEED_ADMIN_EMAIL,
    password,
    role: "admin",
    isEmailVerified: true,
  });
  logger.info({ email: admin.email }, "Admin user created");
  return admin;
}

async function seedProjects(adminId: string) {
  const projects = [
    {
      title: "NEXUS AI",
      slug: "nexus-ai",
      description:
        "Full-stack productivity & AI platform monorepo. React 19 + FastAPI with JWT auth, role-based access, SQLAlchemy 2.0, Alembic migrations, Docker, and full CI/CD.",
      media: { thumbnail: "/uploads/projects/nexus-ai/thumbnail.png", gallery: [] },
      links: { github: "https://github.com/AmanTyagi-01/nexus_ai", liveDemo: "" },
      techStack: ["React 19", "FastAPI", "PostgreSQL", "SQLAlchemy 2.0", "Docker", "GitHub Actions"],
      category: "web",
      status: "completed",
      details: {
        architecture: "Three-layer backend (routes → services → repositories) with a typed React frontend.",
        database: "PostgreSQL via SQLAlchemy 2.0, Alembic-managed migrations.",
      },
      features: ["JWT auth with refresh tokens", "Role-based access control", "CI/CD via GitHub Actions"],
      tags: ["full-stack", "saas", "productivity", "fastapi", "react"],
      version: "1.0.0",
      completionPercent: 100,
      isFeatured: true,
      order: 0,
    },
    {
      title: "OpenIntel – Real-Time Intelligence Platform",
      slug: "openintel-real-time-intelligence-platform",
      description:
        "Full-stack real-time intelligence platform integrating aviation, maritime, wildfire, and global news data into a unified interactive dashboard with map-based analytics.",
      media: { thumbnail: "/uploads/projects/openintel/thumbnail.png", gallery: [] },
      links: { github: "https://github.com/AmanTyagi-01/openintel", liveDemo: "" },
      techStack: ["React", "Python", "FastAPI", "MapLibre", "OpenSky API", "NASA FIRMS", "GDELT", "REST APIs"],
      category: "web",
      status: "completed",
      details: {
        architecture: "Integrated public APIs with geospatial visualization, live data processing, and optimized asynchronous data fetching.",
      },
      features: ["Geospatial visualization", "Live data processing & map-based analytics", "Aviation, maritime, wildfire & global news integration"],
      tags: ["react", "fastapi", "geospatial", "realtime", "maplibre"],
      version: "1.0.0",
      completionPercent: 100,
      isFeatured: true,
      order: 1,
    },
    {
      title: "AI Resume Analyzer",
      slug: "ai-resume-analyzer",
      description:
        "An AI-powered resume analysis platform that extracts resume data, calculates ATS scores, performs keyword matching, and provides personalized improvement suggestions using NLP techniques.",
      media: { thumbnail: "/uploads/projects/ai-resume-analyzer/thumbnail.png", gallery: [] },
      links: { github: "https://github.com/AmanTyagi-01/AI-Resume-Analyzer", liveDemo: "" },
      techStack: ["Python", "Flask", "FastAPI", "spaCy", "Scikit-learn", "Pandas", "SQLAlchemy", "HTML", "CSS", "JavaScript"],
      category: "ai",
      status: "completed",
      details: {
        architecture: "Modular backend design following clean architecture with TF-IDF, cosine similarity, and text preprocessing.",
        features: ["Resume parsing & skill extraction", "ATS scoring & keyword matching", "Recruiter-style feedback & job-role matching", "Automated report generation"],
      },
      features: ["Resume parsing & skill extraction", "ATS scoring & keyword matching", "Recruiter-style feedback & job-role matching", "Automated report generation"],
      tags: ["ai", "nlp", "career", "scikit-learn", "spacy"],
      version: "1.0.0",
      completionPercent: 100,
      isFeatured: true,
      order: 2,
    },
    {
      title: "CareerSwipe AI",
      slug: "careerswipe-ai",
      description:
        "AI-powered career platform featuring ATS resume analysis, internship recommendations, recruiter dashboard, authentication, and personalized career guidance.",
      media: { thumbnail: "/uploads/projects/careerswipe-ai/thumbnail.png", gallery: [] },
      links: { github: "https://github.com/AmanTyagi-01/CareerSwipe-AI", liveDemo: "" },
      techStack: ["Flutter", "Firebase", "Python", "FastAPI", "AI APIs", "SQL"],
      category: "mobile",
      status: "completed",
      details: {
        architecture: "Scalable mobile application architecture with responsive UI, real-time database integration, and intelligent recommendation workflows.",
      },
      features: ["ATS resume analysis", "Internship recommendations & recruiter dashboard", "Firebase auth & profile management", "AI-assisted career insights"],
      tags: ["flutter", "firebase", "fastapi", "ai", "mobile"],
      version: "1.0.0",
      completionPercent: 100,
      isFeatured: true,
      order: 3,
    },
    {
      title: "Smart File Organizer",
      slug: "smart-file-organizer",
      description:
        "Python automation tool for organizing, renaming, and cleaning files with structured logging, customizable rules, and robust CLI support.",
      media: { thumbnail: "/uploads/projects/smart-file-organizer/thumbnail.png", gallery: [] },
      links: { github: "https://github.com/AmanTyagi-01/Smart-file-organizer", liveDemo: "" },
      techStack: ["Python", "CLI", "Automation", "Logging"],
      category: "tooling",
      status: "completed",
      details: {
        architecture: "CLI automation tool with modular file handlers, configurable rule sets, and comprehensive log outputs.",
      },
      features: ["Automatic file categorization", "Batch renaming", "CLI flags & custom directory rules", "Operation logging"],
      tags: ["python", "cli", "automation", "tools"],
      version: "1.0.0",
      completionPercent: 100,
      isFeatured: false,
      order: 4,
    },
    {
      title: "Retail Sales Analysis",
      slug: "retail-sales-analysis",
      description:
        "Data analytics project analyzing retail transactions, customer segmentation, and revenue trends using Python, Pandas, and exploratory data analysis.",
      media: { thumbnail: "/uploads/projects/retail-sales-analysis/thumbnail.png", gallery: [] },
      links: { github: "https://github.com/AmanTyagi-01/retail-sales-analysis", liveDemo: "" },
      techStack: ["Python", "Pandas", "NumPy", "Jupyter Notebook", "Data Analytics"],
      category: "data",
      status: "completed",
      details: {
        architecture: "Exploratory Data Analysis (EDA) pipeline generating business insights and visual trends from structured retail datasets.",
      },
      features: ["Exploratory Data Analysis", "Customer segmentation", "Revenue & sales trend visualization"],
      tags: ["python", "pandas", "data-analytics", "jupyter"],
      version: "1.0.0",
      completionPercent: 100,
      isFeatured: false,
      order: 5,
    },
    {
      title: "TaskFlow Pro",
      slug: "taskflow-pro",
      description:
        "Streamlined task and workflow management application designed for developer productivity and milestone tracking.",
      media: { thumbnail: "/uploads/projects/taskflow-pro/thumbnail.png", gallery: [] },
      links: { github: "https://github.com/AmanTyagi-01/taskflow-pro", liveDemo: "" },
      techStack: ["React", "TypeScript", "Node.js", "Tailwind CSS"],
      category: "web",
      status: "completed",
      details: {},
      features: ["Kanban task management", "Progress tracking", "Priority tagging"],
      tags: ["react", "typescript", "productivity"],
      version: "1.0.0",
      completionPercent: 100,
      isFeatured: false,
      order: 6,
    },
  ];

  await Project.insertMany(
    projects.map((p) => ({ ...p, createdBy: adminId, updatedBy: adminId }))
  );
  logger.info({ count: projects.length }, "Projects seeded");
}

async function seedSkills(adminId: string) {
  const skillGroups: Record<string, string[]> = {
    programming: ["Python", "JavaScript", "C++", "SQL"],
    frontend: ["React.js", "HTML5", "CSS3", "Tailwind CSS"],
    backend: ["FastAPI", "Flask", "REST APIs", "Node.js"],
    database: ["MySQL", "SQLite", "Firebase"],
    ai: ["Pandas", "NumPy", "Scikit-learn", "spaCy", "NLP"],
    tools: ["Git", "GitHub", "Docker", "AWS", "Postman", "VS Code"],
  };

  const docs = Object.entries(skillGroups).flatMap(([category, names], groupIdx) =>
    names.map((name, i) => ({
      name,
      category,
      yearsExperience: 1,
      proficiency: 80 + ((groupIdx + i) % 15),
      order: i,
      createdBy: adminId,
      updatedBy: adminId,
    }))
  );

  await Skill.insertMany(docs);
  logger.info({ count: docs.length }, "Skills seeded");
}

async function seedExperience(adminId: string) {
  const experiences = [
    {
      company: "InternSpark",
      role: "Python Developer Intern",
      type: "internship",
      location: "Remote",
      isRemote: true,
      startDate: new Date("2026-06-01"),
      isCurrent: true,
      responsibilities: [
        "Developed scalable backend services and REST APIs using FastAPI, Python, and SQLAlchemy.",
        "Automated repetitive business workflows through custom Python scripts, significantly reducing manual effort.",
        "Built data analysis and reporting solutions using Pandas, generating meaningful business insights from structured datasets.",
        "Implemented authentication, CRUD operations, and database integration following clean architecture principles.",
        "Integrated third-party APIs and optimized backend performance through debugging and code refactoring.",
        "Maintained version control using Git/GitHub while collaborating in an Agile development environment.",
      ],
      achievements: [
        "Significantly reduced manual effort by automating business workflows",
        "Delivered well-documented, production-ready code with emphasis on readability, maintainability, and testing",
      ],
      techStack: ["FastAPI", "Python", "SQLAlchemy", "Pandas", "Git", "GitHub", "REST APIs"],
      order: 0,
      createdBy: adminId,
      updatedBy: adminId,
    },
    {
      company: "Thiranex",
      role: "Web Development Intern",
      type: "internship",
      location: "Remote",
      isRemote: true,
      startDate: new Date("2026-06-01"),
      endDate: new Date("2026-07-31"),
      isCurrent: false,
      responsibilities: [
        "Developed responsive and interactive web interfaces using HTML, CSS, JavaScript, and REST API integration.",
        "Built reusable frontend components, improving development speed and UI consistency across multiple pages.",
        "Optimized website responsiveness and cross-browser compatibility for enhanced user experience.",
        "Debugged and resolved frontend issues while collaborating through Git/GitHub in a project-based development environment.",
        "Delivered complete web development tasks under industry mentorship following modern software engineering practices.",
      ],
      achievements: [
        "Improved development speed and UI consistency across multiple pages with reusable components",
      ],
      techStack: ["HTML5", "CSS3", "JavaScript", "REST APIs", "Git", "GitHub"],
      order: 1,
      createdBy: adminId,
      updatedBy: adminId,
    },
  ];

  await Experience.insertMany(experiences);
  logger.info("Experience seeded");
}

async function seedEducation(adminId: string) {
  const educationList = [
    {
      institution: "Jaipur National University",
      degree: "Bachelor of Technology (B.Tech)",
      fieldOfStudy: "Computer Science & Engineering",
      location: "Jaipur, India",
      startDate: new Date("2022-08-01"),
      isCurrent: true,
      grade: "CGPA: 7.2",
      description: "Software Engineering student specializing in AI, Full-Stack Development, Backend Engineering, and Data Analytics.",
      order: 0,
      createdBy: adminId,
      updatedBy: adminId,
    },
    {
      institution: "Central Board of Secondary Education (CBSE)",
      degree: "Senior Secondary (Class XII)",
      fieldOfStudy: "Science",
      location: "India",
      startDate: new Date("2021-04-01"),
      endDate: new Date("2022-05-01"),
      isCurrent: false,
      grade: "82%",
      description: "Class XII Examination under CBSE.",
      order: 1,
      createdBy: adminId,
      updatedBy: adminId,
    },
    {
      institution: "Central Board of Secondary Education (CBSE)",
      degree: "Secondary School (Class X)",
      fieldOfStudy: "General Studies",
      location: "India",
      startDate: new Date("2019-04-01"),
      endDate: new Date("2020-05-01"),
      isCurrent: false,
      grade: "72%",
      description: "Class X Examination under CBSE.",
      order: 2,
      createdBy: adminId,
      updatedBy: adminId,
    },
  ];

  await Education.insertMany(educationList);
  logger.info("Education seeded");
}

async function seedSettings() {
  await SiteSettings.findOneAndUpdate(
    { singletonKey: "site_settings" },
    {
      $set: {
        siteName: "Portfolio OS",
        tagline: "Engineering Ideas Into Intelligent Digital Products",
        defaultTheme: "auroraPurple",
        contactEmail: "tyagiaman202@gmail.com",
        githubUsername: "AmanTyagi-01",
        socialLinks: { 
          github: "https://github.com/AmanTyagi-01",
          linkedin: "https://www.linkedin.com/in/aman-tyagi-3b59b5321",
          email: "mailto:tyagiaman202@gmail.com"
        },
      },
    },
    { upsert: true }
  );
  logger.info("Site settings seeded");
}

async function seedCertificates(adminId: string) {
  const certs = [
    {
      title: "AWS Certified Cloud Practitioner (CLF-C02) Cert Prep: 1 Cloud Concepts",
      organization: "LinkedIn Learning",
      issueDate: new Date("2025-09-18"),
      credentialId: "6ab69bca0737a1d35948731ab4e9909c101458309dd88846efe32e2e9c3fc0a7",
      skills: ["Amazon Web Services (AWS)", "Cloud Computing"],
      image: "/uploads/certificates/aws-cloud-practitioner.png",
      category: "cloud",
      order: 0,
      createdBy: adminId,
      updatedBy: adminId,
    },
    {
      title: "Docker for Beginners: a Hands-On Practice Course",
      organization: "Udemy",
      issueDate: new Date("2025-09-13"),
      credentialId: "UC-19b51254-5903-4bc7-b21a-ab1cc98a1d3f",
      skills: ["Docker", "Containers", "DevOps"],
      image: "/uploads/certificates/docker-beginners.png",
      category: "devops",
      order: 1,
      createdBy: adminId,
      updatedBy: adminId,
    },
    {
      title: "Python Object-Oriented Programming",
      organization: "LinkedIn Learning",
      issueDate: new Date("2025-09-18"),
      credentialId: "8f22f720a30a7a0408ac0807c5e665c41bdaa67945ae77143482dd85e4673bac",
      skills: ["Python", "Object-Oriented Programming (OOP)"],
      image: "/uploads/certificates/python-oop.png",
      category: "programming",
      order: 2,
      createdBy: adminId,
      updatedBy: adminId,
    },
    {
      title: "SQL for Data Analysis",
      organization: "LinkedIn Learning",
      issueDate: new Date("2025-09-18"),
      credentialId: "4edc832600cac6479972be859c09d39fa3195660d568cf8a733fdd51f13bb04f",
      skills: ["Data Analysis", "SQL"],
      image: "/uploads/certificates/sql-data-analysis.png",
      category: "data",
      order: 3,
      createdBy: adminId,
      updatedBy: adminId,
    },
    {
      title: "2025 Data Structures Using Python",
      organization: "Udemy",
      issueDate: new Date("2025-09-13"),
      credentialId: "UC-c3940fb3-6515-4e31-a7e5-86ef963fa8f4",
      skills: ["Python", "Data Structures", "Algorithms"],
      image: "/uploads/certificates/dsa-python.png",
      category: "programming",
      order: 4,
      createdBy: adminId,
      updatedBy: adminId,
    },
    {
      title: "Introduction to Front End Development",
      organization: "Simplilearn SkillUp",
      issueDate: new Date("2025-08-31"),
      credentialId: "8886713",
      skills: ["HTML", "CSS", "JavaScript", "Frontend"],
      image: "/uploads/certificates/frontend-intro.png",
      category: "web-development",
      order: 5,
      createdBy: adminId,
      updatedBy: adminId,
    },
  ];

  await Certificate.insertMany(certs);
  logger.info("Certificates seeded");
}

async function seedBlog(adminId: string) {
  await Blog.create({
    title: "Building NEXUS AI: lessons from a production-grade student project",
    slug: "building-nexus-ai",
    content:
      "Most student projects stop at 'it works on my machine.' This post walks through the " +
      "architecture decisions behind NEXUS AI — strict layered backend, typed contracts between " +
      "FastAPI and React, and a CI pipeline that actually catches regressions before they ship.",
    excerpt: "How a layered architecture and real CI turned a class project into something production-ready.",
    tags: ["engineering", "fastapi", "react"],
    readTimeMinutes: 6,
    isPublished: true,
    publishedAt: new Date(),
    createdBy: adminId,
    updatedBy: adminId,
  });
  logger.info("Blog seeded");
}

async function run(): Promise<void> {
  await connectDatabase();

  if (isDestroyRun) {
    await destroy();
    await disconnectDatabase();
    logger.info("Destroy run complete");
    return;
  }

  await destroy(); // idempotent: clear before reseeding so re-running doesn't duplicate
  const admin = await seedAdmin();
  await Promise.all([
    seedProjects(admin.id),
    seedSkills(admin.id),
    seedExperience(admin.id),
    seedEducation(admin.id),
    seedCertificates(admin.id),
    seedBlog(admin.id),
    seedSettings(),
  ]);

  logger.info("✅ Seed complete");
  await disconnectDatabase();
}

run().catch((err) => {
  logger.error({ err }, "Seed script failed");
  process.exit(1);
});
