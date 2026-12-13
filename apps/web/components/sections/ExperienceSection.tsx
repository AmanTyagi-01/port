"use client";
import React, { useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { MapPin } from "lucide-react";
import { EditorialSection, FlowHeading, Tilt, ease, useCenterActive } from "@/components/Editorial";
import { Experience } from "@/types/api";

const fallback = [
  { period: "Jun 2026 — Present", role: "Python Developer Intern", company: "InternSpark", location: "Remote",
    points: ["Developing backend services and REST APIs with FastAPI, Python and SQLAlchemy.", "Automating business workflows and integrating data analysis scripts with Pandas."],
    stack: ["Python", "FastAPI", "SQLAlchemy", "Pandas", "REST APIs"] },
  { period: "Jun 2026 — Jul 2026", role: "Web Development Intern", company: "Thiranex", location: "Remote",
    points: ["Engineered responsive modern web interfaces with HTML, CSS, JavaScript and REST APIs.", "Collaborated through Git/GitHub in an Agile development environment."],
    stack: ["HTML5", "CSS3", "JavaScript", "REST APIs", "Git"] },
];
type Job = (typeof fallback)[number];

/** Timeline card: 3D tilt + glow on hover, tap squash, stack chips
 *  fill on hover/tap, and the whole card lights (border, node,
 *  company) when scrolled through screen centre on phones. */
function JobCard({ job, i, active, onActivate }: { job: Job; i: number; active: boolean; onActivate: (i: number) => void }) {
  const reduced = useReducedMotion();
  const ref = useCenterActive<HTMLDivElement>(() => onActivate(i));
  const [lit, setLit] = useState<string | null>(null);
  return (
    <div ref={ref} className={`relative flex sm:w-1/2 ${i % 2 ? "sm:ml-auto sm:pl-16" : "sm:pr-16 sm:justify-end"}`}>
      <motion.span aria-hidden
        animate={reduced ? undefined : { scale: active ? 1.45 : 1, rotate: active ? 225 : 45 }}
        transition={{ type: "spring", stiffness: 200, damping: 16 }}
        className={`absolute top-3 h-[15px] w-[15px] border-2 transition-colors duration-500 ${active ? "border-[#A7E8CC] bg-[#34C08D] shadow-[0_0_22px_rgba(52,192,141,0.7)]" : "border-[#34C08D] bg-[#060807]"} ${i % 2 ? "left-0 sm:-left-[8px]" : "left-0 sm:left-auto sm:-right-[8px]"}`} />
      <motion.div className="ml-10 w-full sm:ml-0"
        initial={reduced ? false : { opacity: 0, x: i % 2 ? 56 : -56, filter: "blur(6px)" }}
        whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
        viewport={{ once: false, amount: 0.35 }}
        transition={{ duration: 0.9, ease }}
        onMouseEnter={() => onActivate(i)}>
        <Tilt max={4}>
          <motion.article whileTap={reduced ? undefined : { scale: 0.99 }}
            className={`editorial-card w-full rounded-[1.75rem] border bg-white/[0.03] p-8 backdrop-blur-xl transition-all duration-500 sm:p-10 ${active ? "border-[#34C08D]/55 shadow-[0_30px_70px_-24px_rgba(52,192,141,0.4)]" : "border-white/10"}`}>
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#34C08D]">{job.period}</p>
            <h3 className={`mt-4 origin-left font-serif text-3xl italic transition-all duration-500 sm:text-4xl ${active ? "scale-[1.03] text-[#A7E8CC]" : ""}`}
              style={{ fontFamily: "var(--font-serif, Georgia, serif)" }}>{job.company}</h3>
            <p className="mt-1 text-lg text-neutral-200">{job.role}</p>
            <p className="mt-2 flex items-center gap-1.5 font-mono text-xs text-neutral-500"><MapPin className="h-3.5 w-3.5" />{job.location}</p>
            <ul className="mt-6 space-y-3 leading-relaxed text-neutral-300">
              {job.points.map((pt) => <li key={pt} className="flex gap-3"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#34C08D]" />{pt}</li>)}
            </ul>
            <div className="mt-7 flex flex-wrap gap-2">
              {job.stack.map((s, si) => (
                <motion.button type="button" key={s} aria-pressed={lit === s}
                  initial={reduced ? false : { opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: false, amount: 0.8 }}
                  transition={{ type: "spring", stiffness: 320, damping: 19, delay: si * 0.05 }}
                  whileHover={reduced ? undefined : { y: -4, scale: 1.1 }}
                  whileTap={reduced ? undefined : { scale: 0.92 }}
                  onClick={() => setLit(lit === s ? null : s)}
                  className={`fx-chip-dark cursor-pointer rounded-full border px-3 py-1 font-mono text-[11px] ${lit === s ? "border-transparent bg-[#34C08D] font-bold text-[#04120B]" : "border-white/15 text-neutral-300"}`}>
                  {s}
                </motion.button>
              ))}
            </div>
          </motion.article>
        </Tilt>
      </motion.div>
    </div>
  );
}

export function ExperienceSection({ items }: { items?: Experience[] }) {
  const list: Job[] = items && items.length > 0 ? items.map((item) => ({
    period: `${new Date(item.startDate).toLocaleDateString("en-US", { month: "short", year: "numeric" })} — ${item.isCurrent ? "Present" : item.endDate ? new Date(item.endDate).toLocaleDateString("en-US", { month: "short", year: "numeric" }) : ""}`,
    role: item.role, company: item.company, location: item.location || (item.isRemote ? "Remote" : "On-site"),
    points: item.responsibilities ?? [], stack: item.techStack ?? [],
  })) : fallback;
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 45%"] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 70, damping: 22 });
  const [active, setActive] = useState(0);
  return (
    <EditorialSection id="experience" number="04" eyebrow="Experience" tone="obsidian">
      <FlowHeading text="Where I've worked" italicWord="worked" className="text-5xl sm:text-7xl lg:text-8xl" />
      <div ref={ref} className="relative mt-20">
        <div className="absolute left-[7px] top-0 h-full w-px bg-white/10 sm:left-1/2" />
        <motion.div style={{ scaleY: lineScale }} className="absolute left-[7px] top-0 h-full w-px origin-top bg-gradient-to-b from-[#34C08D] to-[#1B4D3E] sm:left-1/2" />
        <div className="space-y-16 sm:space-y-24">
          {list.map((job, i) => <JobCard key={job.company + i} job={job} i={i} active={active === i} onActivate={setActive} />)}
        </div>
      </div>
    </EditorialSection>
  );
}
