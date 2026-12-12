"use client";
import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Mail, Github, Linkedin, ArrowUpRight } from "lucide-react";
import { EditorialSection, FlowHeading, Magnetic, SweepFill, ease, fadeUp, useCenterActive } from "@/components/Editorial";

const channels = [
  { name: "Email", detail: "tyagiaman202@gmail.com", href: "mailto:tyagiaman202@gmail.com", icon: Mail, note: "Fastest reply — within 24 hours" },
  { name: "GitHub", detail: "github.com/AmanTyagi-01", href: "https://github.com/AmanTyagi-01", icon: Github, note: "Code, projects & experiments" },
  { name: "LinkedIn", detail: "in/aman-tyagi-3b59b5321", href: "https://www.linkedin.com/in/aman-tyagi-3b59b5321", icon: Linkedin, note: "Let's connect professionally" },
];

/** Channel row: emerald sweep + slide on hover, tap squash, and on
 *  phones it lights as it scrolls through screen centre. */
function ChannelRow({ c, i, active, onActivate }: {
  c: (typeof channels)[number]; i: number; active: boolean; onActivate: (i: number) => void;
}) {
  const Icon = c.icon;
  const reduced = useReducedMotion();
  const ref = useCenterActive<HTMLDivElement>(() => onActivate(i));
  return (
    <motion.div ref={ref}
      initial={reduced ? false : { opacity: 0, x: -40, filter: "blur(5px)" }}
      whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
      viewport={{ once: false, amount: 0.55 }}
      transition={{ duration: 0.75, delay: i * 0.08, ease }}>
      <motion.a href={c.href}
        {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        onMouseEnter={() => onActivate(i)} onFocus={() => onActivate(i)}
        whileTap={reduced ? undefined : { scale: 0.99 }}
        className="fx-row group relative grid items-center gap-3 overflow-hidden border-t border-white/10 px-3 py-8 last:border-b sm:grid-cols-12 sm:px-5">
        <SweepFill active={active} />
        <span className="relative flex items-center gap-4 sm:col-span-4">
          <Magnetic strength={0.35}>
            <span className={`flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-700 ${active ? "rotate-[360deg] border-transparent bg-[#34C08D] text-[#04120B] shadow-[0_0_30px_rgba(52,192,141,0.45)]" : "border-[#34C08D]/40 text-[#34C08D]"}`}>
              <Icon className="h-5 w-5" />
            </span>
          </Magnetic>
          <span className={`origin-left font-serif text-3xl italic transition-all duration-500 sm:text-4xl ${active ? "translate-x-2 scale-[1.04] text-[#A7E8CC]" : ""}`}
            style={{ fontFamily: "var(--font-serif, Georgia, serif)" }}>{c.name}</span>
        </span>
        <span className={`relative font-mono text-sm transition-colors duration-500 sm:col-span-4 ${active ? "text-[#E3F5EC]" : "text-neutral-300"}`}>{c.detail}</span>
        <span className="relative text-sm text-neutral-500 sm:col-span-3">{c.note}</span>
        <span className={`relative hidden h-11 w-11 items-center justify-center justify-self-end rounded-full border transition-all duration-500 sm:flex ${active ? "rotate-45 border-transparent bg-[#34C08D] text-[#04120B]" : "border-white/15 text-neutral-500"}`}>
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </motion.a>
    </motion.div>
  );
}

export function ContactSection() {
  const [active, setActive] = useState(0);
  return (
    <EditorialSection id="contact" number="10" eyebrow="Contact — say hello" tone="obsidian" blendFrom="obsidian">
      <FlowHeading text="Let's build something" italicWord="something" className="text-5xl sm:text-7xl lg:text-8xl" />
      <FlowHeading text="worth remembering." italicWord="remembering." className="text-5xl sm:text-7xl lg:text-8xl" />
      <motion.p {...fadeUp} transition={{ duration: 0.9, ease }} className="mt-8 max-w-xl text-lg leading-relaxed text-neutral-400">
        Internships, freelance builds or an idea that needs a developer — my inbox is open.
        Jaipur based, working with teams anywhere.
      </motion.p>
      <div className="mt-16">
        {channels.map((c, i) => <ChannelRow key={c.name} c={c} i={i} active={active === i} onActivate={setActive} />)}
      </div>
    </EditorialSection>
  );
}
