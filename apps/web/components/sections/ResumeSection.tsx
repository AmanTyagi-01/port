"use client";
import React from "react";
import { motion } from "framer-motion";
import { Download, FileText } from "lucide-react";
import { EditorialSection, FlowHeading, fadeUp, ease } from "@/components/Editorial";

export function ResumeSection() {
  return (
    <EditorialSection id="resume" number="07" eyebrow="Resume" tone="ivory">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <FlowHeading text="One page," italicWord="page," className="text-5xl sm:text-7xl lg:text-8xl" />
          <FlowHeading text="the whole story." italicWord="story." className="text-5xl sm:text-7xl lg:text-8xl" />
          <motion.p {...fadeUp} transition={{ duration: 0.9, ease }} className="mt-8 max-w-lg text-lg leading-relaxed text-neutral-600">
            Internships at InternSpark and Thiranex, four featured projects, and the full toolkit — condensed for busy recruiters.
          </motion.p>
        </div>
        <motion.div {...fadeUp} transition={{ duration: 0.9, delay: 0.12, ease }} className="lg:col-span-4">
          <a href="/resume.pdf" download="Aman_Tyagi_Resume.pdf" className="editorial-card group block rounded-[2rem] bg-[#0A0D0B] p-10 text-[#F2F5F1]">
            <FileText className="h-10 w-10 text-[#34C08D] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" />
            <p className="mt-8 font-serif text-3xl italic" style={{ fontFamily: "var(--font-serif, Georgia, serif)" }}>Aman Tyagi — Resume</p>
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.25em] text-neutral-400">PDF · Updated 2026</p>
            <span className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#34C08D] px-6 py-3 font-medium text-[#0A0D0B] transition-transform duration-500 group-hover:scale-105">
              <Download className="h-4 w-4" /> Download
            </span>
          </a>
        </motion.div>
      </div>
    </EditorialSection>
  );
}
