"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EditorialSection, FlowHeading, fadeUp, ease } from "@/components/Editorial";
import { BlogPost } from "@/types/api";

export function BlogSection({ posts }: { posts?: BlogPost[] }) {
  const list = posts ?? [];
  return (
    <EditorialSection id="blog" number="08" eyebrow="Writing" tone="obsidian">
      <FlowHeading text="Notes from building" italicWord="building" className="text-5xl sm:text-7xl lg:text-8xl" />
      {list.length === 0 ? (
        <motion.div {...fadeUp} transition={{ duration: 0.9, ease }} className="mt-12 max-w-xl rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl sm:p-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#34C08D]">In draft</p>
          <h3 className="mt-4 font-serif text-3xl italic text-[#F2F5F1]" style={{ fontFamily: "var(--font-serif, Georgia, serif)" }}>
            First essays are being written.
          </h3>
          <p className="mt-3 leading-relaxed text-neutral-400">
            Lessons from shipping real products — published here as soon as
            they are ready, not before.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Building Styllo", "OpenIntel data pipelines", "Flutter in production"].map((chip) => (
              <span key={chip} className="rounded-full border border-[#34C08D]/35 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#A7E8CC]">
                {chip}
              </span>
            ))}
          </div>
        </motion.div>
      ) : (
        <div className="mt-16">
          {list.map((post, i) => (
            <motion.div key={post._id} {...fadeUp} transition={{ duration: 0.85, delay: i * 0.08, ease }}>
              <Link href={`/blog/${post.slug}`} className="group grid items-baseline gap-3 border-t border-white/10 py-8 last:border-b sm:grid-cols-12">
                <span className="font-mono text-xs text-[#178A63] sm:col-span-1">0{i + 1}</span>
                <span className="font-serif text-3xl italic transition-all duration-500 group-hover:translate-x-3 group-hover:text-[#A7E8CC] sm:col-span-7 sm:text-4xl" style={{ fontFamily: "var(--font-serif, Georgia, serif)" }}>{post.title}</span>
                <span className="text-sm text-neutral-500 sm:col-span-3">{post.readTimeMinutes} min read</span>
                <ArrowUpRight className="hidden h-6 w-6 justify-self-end text-neutral-600 transition-all duration-500 group-hover:rotate-45 group-hover:text-[#34C08D] sm:block" />
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </EditorialSection>
  );
}
