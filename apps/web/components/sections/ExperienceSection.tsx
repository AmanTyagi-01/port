"use client";

import React, { useState } from "react";
import { Briefcase, Calendar, MapPin, X } from "lucide-react";
import { SectionWrapper } from "@/components/SectionWrapper";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";
import { Experience } from "@/types/api";

interface ExperienceSectionProps {
  items?: Experience[];
}

interface ExperienceItemData {
  period: string;
  role: string;
  company: string;
  location: string;
  description?: string[];
  techStack?: string[];
}

export function ExperienceSection({ items }: ExperienceSectionProps) {
  const [modalOpen, setModalOpen] = useState(false);

  // Exact real-world experiences from LinkedIn and resume
  const realExperiences: ExperienceItemData[] = [
    {
      period: "Jun 2026 — Present",
      role: "Python Developer Intern",
      company: "InternSpark",
      location: "Remote",
      description: [
        "Developing backend services and REST APIs with FastAPI, Python, and SQLAlchemy.",
        "Automating business workflows and integrating data analysis scripts with Pandas.",
      ],
      techStack: ["Python", "FastAPI", "SQLAlchemy", "Pandas", "REST APIs"],
    },
    {
      period: "Jun 2026 — Jul 2026",
      role: "Web Development Intern",
      company: "Thiranex",
      location: "Remote",
      description: [
        "Engineered responsive modern web interfaces with HTML, CSS, JavaScript, and REST APIs.",
        "Collaborated through Git/GitHub in an Agile development environment.",
      ],
      techStack: ["HTML5", "CSS3", "JavaScript", "REST APIs", "Git"],
    },
  ];

  // If backend database has items, map them or merge
  const displayList: ExperienceItemData[] =
    items && items.length > 0
      ? items.map((item) => ({
          period: `${new Date(item.startDate).toLocaleDateString("en-US", { month: "short", year: "numeric" })} — ${
            item.isCurrent
              ? "Present"
              : item.endDate
              ? new Date(item.endDate).toLocaleDateString("en-US", { month: "short", year: "numeric" })
              : ""
          }`,
          role: item.role,
          company: item.company,
          location: item.location || (item.isRemote ? "Remote" : "On-site"),
          description: item.responsibilities,
          techStack: item.techStack,
        }))
      : realExperiences;

  return (
    <SectionWrapper id="experience" watermarkNumber="04">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Column: Title and CTA */}
        <div className="lg:col-span-5 space-y-6">
          <Reveal>
            <SectionHeader
              eyebrow="EXPERIENCE"
              title="Building In The Real World"
              subtitle="Internships, collaborations and hands-on experience that shaped my journey."
              ctaText="View Full Experience"
              onCtaClick={() => setModalOpen(true)}
            />
          </Reveal>
        </div>

        {/* Right Column: Clean Vertical Timeline */}
        <div className="lg:col-span-7">
          <div className="relative pl-6 sm:pl-8 space-y-8 border-l border-[#C6A779]/30 ml-3">
            {displayList.map((exp, idx) => (
              <Reveal key={exp.company + idx} delay={idx * 90}>
                <div className="relative group">
                  {/* Glowing Emerald Timeline Node */}
                  <span
                    className="absolute -left-[31px] sm:-left-[39px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-[#D8BE96] bg-[#141210] transition-all duration-300 group-hover:bg-[#C6A779] group-hover:scale-125"
                    style={{
                      boxShadow: "0 0 10px rgba(198, 167, 121, 0.5)",
                    }}
                  />

                  <div className="rounded-2xl border border-white/[0.06] bg-[#1E1913]/70 p-5 sm:p-6 backdrop-blur-xl transition-all duration-300 hover:border-[#C6A779]/40 hover:bg-[#211B14] hover:shadow-[0_0_25px_rgba(198, 167, 121,0.1)]">
                    {/* Period & Meta */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-xs font-semibold tracking-wider text-[#C6A779]">
                        {exp.period}
                      </span>
                      <span className="font-mono text-[11px] text-stone-500 flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-[#D8BE96]" />
                        {exp.location}
                      </span>
                    </div>

                    {/* Role & Company */}
                    <h3
                      className="text-lg font-bold text-white tracking-tight"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {exp.role}
                    </h3>
                    <p className="text-sm font-medium text-stone-400 mb-3">
                      {exp.company}
                    </p>

                    {/* Responsibilities */}
                    {exp.description && exp.description.length > 0 && (
                      <ul className="space-y-1.5 text-xs text-stone-400 mb-4">
                        {exp.description.map((r, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-[#C6A779] mt-0.5 font-bold">›</span>
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Tech Badges */}
                    {exp.techStack && exp.techStack.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-1">
                        {exp.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-white/5 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-stone-300 transition-colors group-hover:border-[#C6A779]/20"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Full Experience Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-2xl rounded-2xl border border-[#C6A779]/30 bg-[#1B1712] p-6 shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-mono text-xs uppercase tracking-widest text-[#C6A779]">
                {"// COMPLETE CAREER & INTERNSHIP TIMELINE"}
              </span>
              <button
                onClick={() => setModalOpen(false)}
                className="text-stone-400 hover:text-white p-1"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-4">
              {displayList.map((item, i) => (
                <div key={i} className="p-4 rounded-xl border border-white/10 bg-white/[0.02] space-y-2">
                  <div className="flex justify-between items-center text-xs font-mono text-[#C6A779]">
                    <span>{item.period}</span>
                    <span className="text-stone-500">{item.location}</span>
                  </div>
                  <h4 className="text-base font-bold text-white">{item.role} · {item.company}</h4>
                  {item.description && (
                    <ul className="text-xs text-stone-400 space-y-1">
                      {item.description.map((d, di) => (
                        <li key={di}>• {d}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </SectionWrapper>
  );
}
