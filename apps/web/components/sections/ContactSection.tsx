"use client";
import React from "react";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, ArrowUpRight } from "lucide-react";
import { EditorialSection, FlowHeading, Magnetic, fadeUp, ease } from "@/components/Editorial";

const channels = [
  { name: "Email", detail: "tyagiaman202@gmail.com", href: "mailto:tyagiaman202@gmail.com", icon: Mail, note: "Fastest reply — within 24 hours" },
  { name: "GitHub", detail: "github.com/AmanTyagi-01", href: "https://github.com/AmanTyagi-01", icon: Github, note: "Code, projects & experiments" },
  { name: "LinkedIn", detail: "in/aman-tyagi-3b59b5321", href: "https://www.linkedin.com/in/aman-tyagi-3b59b5321", icon: Linkedin, note: "Let's connect professionally" },
];

export function ContactSection() {
  return (
    <EditorialSection id="contact" number="10" eyebrow="Contact — say hello" tone="obsidian" blendFrom="obsidian">
      <FlowHeading text="Let's build something" italicWord="something" className="text-5xl sm:text-7xl lg:text-8xl" />
      <FlowHeading text="worth remembering." italicWord="remembering." className="text-5xl sm:text-7xl lg:text-8xl" />
      <motion.p {...fadeUp} transition={{ duration: 0.9, ease }} className="mt-8 max-w-xl text-lg leading-relaxed text-stone-400">
        Internships, freelance builds or an idea that needs a developer — my inbox is open.
        Jaipur based, working with teams anywhere.
      </motion.p>
      <div className="mt-16">
        {channels.map((c, i) => {
          const Icon = c.icon;
          return (
            <motion.a key={c.name} {...fadeUp} transition={{ duration: 0.85, delay: i * 0.1, ease }} href={c.href}
              {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group grid items-center gap-3 border-t border-white/10 py-8 last:border-b sm:grid-cols-12">
              <span className="flex items-center gap-4 sm:col-span-4">
                <Magnetic strength={0.35}><span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C6A779]/40 text-[#C6A779] transition-all duration-700 group-hover:rotate-[360deg] group-hover:bg-[#C6A779] group-hover:text-[#171717]"><Icon className="h-5 w-5" /></span></Magnetic>
                <span className="font-serif text-3xl italic transition-transform duration-500 group-hover:translate-x-2 sm:text-4xl" style={{ fontFamily: "var(--font-serif, Georgia, serif)" }}>{c.name}</span>
              </span>
              <span className="font-mono text-sm text-stone-300 sm:col-span-4">{c.detail}</span>
              <span className="text-sm text-stone-500 sm:col-span-3">{c.note}</span>
              <ArrowUpRight className="hidden h-7 w-7 justify-self-end text-stone-600 transition-all duration-500 group-hover:rotate-45 group-hover:text-[#C6A779] sm:block" />
            </motion.a>
          );
        })}
      </div>
    </EditorialSection>
  );
}
