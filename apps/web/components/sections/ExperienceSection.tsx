"use client";
import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { MapPin } from "lucide-react";
import { EditorialSection, FlowHeading, fadeUp, ease } from "@/components/Editorial";
import { Experience } from "@/types/api";

const fallback = [
  { period: "Jun 2026 — Present", role: "Python Developer Intern", company: "InternSpark", location: "Remote",
    points: ["Developing backend services and REST APIs with FastAPI, Python and SQLAlchemy.", "Automating business workflows and integrating data analysis scripts with Pandas."],
    stack: ["Python", "FastAPI", "SQLAlchemy", "Pandas", "REST APIs"] },
  { period: "Jun 2026 — Jul 2026", role: "Web Development Intern", company: "Thiranex", location: "Remote",
    points: ["Engineered responsive modern web interfaces with HTML, CSS, JavaScript and REST APIs.", "Collaborated through Git/GitHub in an Agile development environment."],
    stack: ["HTML5", "CSS3", "JavaScript", "REST APIs", "Git"] },
];

export function ExperienceSection({ items }: { items?: Experience[] }) {
  const list = items && items.length > 0 ? items.map((item) => ({
    period: `${new Date(item.startDate).toLocaleDateString("en-US", { month: "short", year: "numeric" })} — ${item.isCurrent ? "Present" : item.endDate ? new Date(item.endDate).toLocaleDateString("en-US", { month: "short", year: "numeric" }) : ""}`,
    role: item.role, company: item.company, location: item.location || (item.isRemote ? "Remote" : "On-site"),
    points: item.responsibilities ?? [], stack: item.techStack ?? [],
  })) : fallback;
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 45%"] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 70, damping: 22 });

  return (
    <EditorialSection id="experience" number="04" eyebrow="Experience" tone="obsidian">
      <FlowHeading text="Where I've" italicWord="worked" className="text-5xl sm:text-7xl lg:text-8xl" />
      <div ref={ref} className="relative mt-20">
        <div className="absolute left-[7px] top-0 h-full w-px bg-white/10 sm:left-1/2" />
        <motion.div style={{ scaleY: lineScale }} className="absolute left-[7px] top-0 h-full w-px origin-top bg-gradient-to-b from-[#C6A779] to-[#705665] sm:left-1/2" />
        <div className="space-y-16 sm:space-y-24">
          {list.map((job, i) => (
            <div key={job.company + i} className={`relative flex sm:w-1/2 ${i % 2 ? "sm:ml-auto sm:pl-16" : "sm:pr-16 sm:justify-end"}`}>
              <span className={`absolute top-3 h-[15px] w-[15px] rotate-45 border-2 border-[#C6A779] bg-[#141210] ${i % 2 ? "left-0 sm:-left-[8px]" : "left-0 sm:left-auto sm:-right-[8px]"}`} />
              <motion.article {...fadeUp} transition={{ duration: 0.9, ease }} className="editorial-card ml-10 w-full rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl sm:ml-0 sm:p-10">
                <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#C6A779]">{job.period}</p>
                <h3 className="mt-4 font-serif text-3xl italic sm:text-4xl" style={{ fontFamily: "var(--font-serif, Georgia, serif)" }}>{job.company}</h3>
                <p className="mt-1 text-lg text-stone-200">{job.role}</p>
                <p className="mt-2 flex items-center gap-1.5 font-mono text-xs text-stone-500"><MapPin className="h-3.5 w-3.5" />{job.location}</p>
                <ul className="mt-6 space-y-3 leading-relaxed text-stone-300">
                  {job.points.map((pt) => <li key={pt} className="flex gap-3"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#C6A779]" />{pt}</li>)}
                </ul>
                <div className="mt-7 flex flex-wrap gap-2">
                  {job.stack.map((s) => <span key={s} className="rounded-full border border-white/12 px-3 py-1 font-mono text-[11px] text-stone-300">{s}</span>)}
                </div>
              </motion.article>
            </div>
          ))}
        </div>
      </div>
    </EditorialSection>
  );
}
