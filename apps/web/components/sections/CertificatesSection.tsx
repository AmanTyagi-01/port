"use client";
import React from "react";
import { motion } from "framer-motion";
import { Award, ArrowUpRight } from "lucide-react";
import { EditorialSection, FlowHeading, fadeUp, ease } from "@/components/Editorial";
import { Certificate } from "@/types/api";

export function CertificatesSection({ items }: { items?: Certificate[] }) {
  const list = items ?? [];
  return (
    <EditorialSection id="certificates" number="06" eyebrow="Certificates" tone="obsidian">
      <FlowHeading text="Proof of" italicWord="learning" className="text-5xl sm:text-7xl lg:text-8xl" />
      {list.length === 0 ? (
        <motion.p {...fadeUp} transition={{ duration: 0.9, ease }} className="mt-12 max-w-xl text-lg text-neutral-400">
          Certifications are being curated — the projects and internships above are the real proof meanwhile.
        </motion.p>
      ) : (
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((cert, i) => (
            <motion.article key={cert._id} {...fadeUp} transition={{ duration: 0.85, delay: (i % 3) * 0.1, ease }} className="editorial-card rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl">
              <Award className="h-8 w-8 text-[#34C08D]" />
              <h3 className="mt-6 font-serif text-2xl italic" style={{ fontFamily: "var(--font-serif, Georgia, serif)" }}>{cert.title}</h3>
              <p className="mt-2 text-neutral-400">{cert.organization}</p>
              <p className="mt-1 font-mono text-xs text-neutral-500">{new Date(cert.issueDate).toLocaleDateString("en-US", { month: "short", year: "numeric" })}</p>
              {cert.verificationUrl && (
                <a href={cert.verificationUrl} target="_blank" rel="noopener noreferrer" className="editorial-link mt-6 inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.2em] text-[#A7E8CC]">Verify <ArrowUpRight className="h-3.5 w-3.5" /></a>
              )}
            </motion.article>
          ))}
        </div>
      )}
    </EditorialSection>
  );
}
