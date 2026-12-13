"use client";
import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Mail, Github, Linkedin } from "lucide-react";
import { EditorialSection, FlowHeading, Magnetic, ease, fadeUp } from "@/components/Editorial";

/**
 * Contact = ICONS ONLY (Aman's standing rule): mail / LinkedIn /
 * GitHub icon buttons with small labels + tooltips. No address
 * rows, no send-message form. Mail opens the mail app; LinkedIn
 * and GitHub open in a new tab.
 */
const channels = [
  { name: "Email", href: "mailto:tyagiaman202@gmail.com", icon: Mail, external: false },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/aman-tyagi-3b59b5321", icon: Linkedin, external: true },
  { name: "GitHub", href: "https://github.com/AmanTyagi-01", icon: Github, external: true },
];

export function ContactSection() {
  const [active, setActive] = useState(-1);
  const reduced = useReducedMotion();
  return (
    <EditorialSection id="contact" number="10" eyebrow="Contact — say hello" tone="obsidian" blendFrom="obsidian">
      <FlowHeading text="Let's build something" italicWord="something" className="text-5xl sm:text-7xl lg:text-8xl" />
      <FlowHeading text="worth remembering." italicWord="remembering." className="text-5xl sm:text-7xl lg:text-8xl" />
      <motion.p {...fadeUp} transition={{ duration: 0.9, ease }} className="mt-8 max-w-xl text-lg leading-relaxed text-neutral-400">
        Internships, freelance builds or an idea that needs a developer — my inbox is open.
        Jaipur based, working with teams anywhere.
      </motion.p>
      <div className="mt-14 flex flex-wrap items-start gap-6 sm:gap-10">
        {channels.map((c, i) => {
          const Icon = c.icon;
          const isActive = active === i;
          return (
            <motion.div key={c.name}
              initial={reduced ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: i * 0.1, ease }}>
              <Magnetic strength={0.35}>
                <motion.a
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  title={c.name}
                  aria-label={c.name}
                  data-cursor-label={c.name}
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(-1)}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(-1)}
                  whileTap={reduced ? undefined : { scale: 0.94 }}
                  className={`flex h-20 w-20 items-center justify-center rounded-full border transition-all duration-500 sm:h-24 sm:w-24 ${
                    isActive
                      ? "rotate-[8deg] border-transparent bg-[#34C08D] text-[#04120B] shadow-[0_24px_50px_-14px_rgba(52,192,141,0.85)]"
                      : "border-[#34C08D]/45 bg-[#04120B]/70 text-[#34C08D] shadow-[0_18px_40px_-20px_rgba(0,0,0,0.9)]"
                  }`}
                >
                  <Icon className="h-8 w-8 sm:h-9 sm:w-9" />
                </motion.a>
              </Magnetic>
              <p className={`mt-3 text-center font-mono text-[11px] uppercase tracking-[0.28em] transition-colors duration-500 ${isActive ? "text-[#A7E8CC]" : "text-neutral-500"}`}>
                {c.name}
              </p>
            </motion.div>
          );
        })}
      </div>
    </EditorialSection>
  );
}
