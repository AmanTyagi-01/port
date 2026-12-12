"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FlowHeading } from "@/components/Editorial";

interface SectionHeaderProps { eyebrow: string; title: string; highlight?: string; subtitle?: string; ctaText?: string; ctaHref?: string; onCtaClick?: () => void; className?: string; }

export function SectionHeader({ eyebrow, title, highlight, subtitle, ctaText, ctaHref, onCtaClick, className = "" }: SectionHeaderProps) {
  return (
    <div className={className}>
      <p className="mb-5 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.35em] text-[#178A63]">
        <span className="h-2 w-2 rotate-45 bg-[#34C08D]" />{eyebrow}<span className="editorial-rule w-24" />
      </p>
      <FlowHeading text={title} italicWord={highlight} className="text-5xl sm:text-6xl lg:text-7xl" />
      {subtitle && <p className="mt-6 max-w-xl text-lg leading-relaxed opacity-70">{subtitle}</p>}
      {ctaText && (
        <div className="mt-8">
          {ctaHref ? (
            <Link href={ctaHref} className="group inline-flex items-center gap-2 rounded-full bg-[#34C08D] px-6 py-3 font-medium text-[#0A0D0B] transition-transform duration-500 hover:scale-105">{ctaText}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
          ) : (
            <button onClick={onCtaClick} className="group inline-flex items-center gap-2 rounded-full bg-[#34C08D] px-6 py-3 font-medium text-[#0A0D0B] transition-transform duration-500 hover:scale-105">{ctaText}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></button>
          )}
        </div>
      )}
    </div>
  );
}
