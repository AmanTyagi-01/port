"use client";
import React from "react";
import { motion } from "framer-motion";
import { EditorialSection, FlowHeading, fadeUp, ease } from "@/components/Editorial";
import { SkillsGrouped } from "@/types/api";

const groups = [
  { name: "Languages", items: ["Python", "TypeScript", "JavaScript", "Java", "Go", "Dart", "Kotlin", "C++", "SQL"] },
  { name: "Frontend & Mobile", items: ["React", "Next.js", "Flutter", "HTML5", "CSS3"] },
  { name: "Backend & APIs", items: ["FastAPI", "Flask", "Node.js", "REST APIs", "Firebase"] },
  { name: "Data & AI", items: ["Pandas", "NumPy", "scikit-learn", "spaCy / NLP", "Excel / VBA"] },
  { name: "Tools & Cloud", items: ["Git & GitHub", "Docker", "AWS", "Postman"] },
];

export function SkillsSection({ grouped: _grouped }: { grouped?: SkillsGrouped }) {
  return (
    <EditorialSection id="skills" number="03" eyebrow="The toolkit" tone="ivory" blendFrom="ivory">
      <FlowHeading text="Tools of the" italicWord="trade" className="text-5xl sm:text-7xl lg:text-8xl" />
      <div className="mt-16 space-y-0">
        {groups.map((g, gi) => (
          <motion.div key={g.name} {...fadeUp} transition={{ duration: 0.85, delay: gi * 0.08, ease }} className="group grid gap-4 border-t border-[#171717]/12 py-9 last:border-b lg:grid-cols-12 lg:items-baseline">
            <div className="flex items-baseline gap-4 lg:col-span-4">
              <span className="font-mono text-xs text-[#B08D57]">0{gi + 1}</span>
              <h3 className="font-serif text-3xl italic text-[#171717] transition-transform duration-500 group-hover:translate-x-2 sm:text-4xl" style={{ fontFamily: "var(--font-serif, Georgia, serif)" }}>{g.name}</h3>
            </div>
            <div className="flex flex-wrap gap-2.5 lg:col-span-8">
              {g.items.map((item, ii) => (
                <motion.span key={item} initial={{ opacity: 0, y: 18, scale: 0.92 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: ii * 0.05, ease }}
                  className="cursor-default rounded-full border border-[#171717]/15 bg-white/50 px-4 py-2 text-sm text-[#292929] transition-all duration-400 hover:-translate-y-1 hover:border-[#171717] hover:bg-[#171717] hover:text-[#E6D3AE]">
                  {item}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </EditorialSection>
  );
}
