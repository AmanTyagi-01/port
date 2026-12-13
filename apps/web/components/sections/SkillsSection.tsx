"use client";
import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EditorialSection, FlowHeading, SweepFill, ease, useCenterActive } from "@/components/Editorial";
import { SkillsGrouped } from "@/types/api";

const groups = [
  { name: "Languages", items: ["Python", "TypeScript", "JavaScript", "Java", "Go", "Dart", "Kotlin", "C++", "SQL"] },
  { name: "Frontend & Mobile", items: ["React", "Next.js", "Flutter", "HTML5", "CSS3"] },
  { name: "Backend & APIs", items: ["FastAPI", "Flask", "Node.js", "REST APIs", "Firebase"] },
  { name: "Data & AI", items: ["Pandas", "NumPy", "scikit-learn", "spaCy / NLP", "Excel / VBA"] },
  { name: "Tools & Cloud", items: ["Git & GitHub", "Docker", "AWS", "Postman"] },
];

/** Category row: heading + chips light up on hover, and on phones
 *  when scrolled through screen centre. Chips pop in staggered on
 *  every scroll pass, fill emerald + lift on hover, squash on tap,
 *  and stay lit after a tap until another chip is chosen. */
function SkillGroup({ g, gi, lit, setLit }: {
  g: (typeof groups)[number]; gi: number; lit: string | null; setLit: (v: string | null) => void;
}) {
  const [active, setActive] = useState(false);
  const reduced = useReducedMotion();
  const ref = useCenterActive<HTMLDivElement>(() => setActive(true));
  return (
    <motion.div ref={ref}
      initial={reduced ? false : { opacity: 0, y: 36, filter: "blur(5px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: false, amount: 0.35 }}
      transition={{ duration: 0.8, ease }}
      onMouseEnter={() => setActive(true)} onMouseLeave={() => setActive(false)}
      className="group relative grid gap-4 overflow-hidden border-t border-[#0A0D0B]/12 px-3 py-9 last:border-b sm:px-5 lg:grid-cols-12 lg:items-baseline">
      <SweepFill active={active} accent="#34C08D" />
      <div className="relative flex items-baseline gap-4 lg:col-span-4">
        <span className={`flex h-8 w-8 shrink-0 translate-y-1 items-center justify-center rounded-full border font-mono text-xs transition-all duration-500 ${active ? "rotate-[360deg] border-transparent bg-[#0B2E20] font-bold text-[#A7E8CC]" : "border-[#0A0D0B]/20 text-[#178A63]"}`}>0{gi + 1}</span>
        <h3 className={`origin-left font-serif text-3xl italic transition-all duration-500 sm:text-4xl ${active ? "translate-x-2 scale-[1.04] text-[#0B4D33]" : "text-[#0A0D0B]"}`}
          style={{ fontFamily: "var(--font-serif, Georgia, serif)" }}>{g.name}</h3>
      </div>
      <div className="relative flex flex-wrap gap-2.5 lg:col-span-8">
        {g.items.map((item, ii) => {
          const on = lit === item;
          return (
            <motion.button type="button" key={item} aria-pressed={on}
              initial={reduced ? false : { opacity: 0, y: 22, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.8 }}
              transition={{ type: "spring", stiffness: 320, damping: 19, delay: ii * 0.045 }}
              whileHover={reduced ? undefined : { y: -5, scale: 1.09, rotate: ii % 2 ? 1.2 : -1.2 }}
              whileTap={reduced ? undefined : { scale: 0.92 }}
              onClick={() => setLit(on ? null : item)}
              className={`fx-chip cursor-pointer rounded-full border px-4 py-2 text-sm font-medium ${on
                ? "border-transparent bg-[#0B2E20] text-[#A7E8CC] shadow-[0_14px_30px_-8px_rgba(11,46,32,0.55)]"
                : "border-[#0A0D0B]/18 bg-white/60 text-[#1A211C]"}`}>
              {item}
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}

export function SkillsSection({ grouped: _grouped }: { grouped?: SkillsGrouped }) {
  const [lit, setLit] = useState<string | null>(null);
  return (
    <EditorialSection id="skills" number="03" eyebrow="The toolkit" tone="ivory" blendFrom="ivory">
      <FlowHeading text="Tools of the trade" italicWord="trade" className="text-5xl sm:text-7xl lg:text-8xl" />
      <div className="mt-16">
        {groups.map((g, gi) => <SkillGroup key={g.name} g={g} gi={gi} lit={lit} setLit={setLit} />)}
      </div>
    </EditorialSection>
  );
}
