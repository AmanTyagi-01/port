"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  ctaText?: string;
  ctaHref?: string;
  onCtaClick?: () => void;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  highlight,
  subtitle,
  ctaText,
  ctaHref,
  onCtaClick,
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={`space-y-3 ${className}`}>
      {/* Monospace Eyebrow */}
      <p
        className="font-mono text-xs uppercase tracking-[0.2em] flex items-center gap-2"
        style={{ color: "var(--theme-accent, #C6A779)" }}
      >
        <span>{"//"}</span>
        <span>{eyebrow}</span>
      </p>

      {/* Main Headline */}
      <h2
        className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.15]"
        style={{ fontFamily: "var(--font-heading)" }}
      >
        {highlight && title.includes(highlight) ? (
          <>
            {title.substring(0, title.indexOf(highlight))}
            <span
              style={{
                color: "var(--theme-accent, #C6A779)",
                textShadow: "0 0 24px var(--theme-glow, rgba(198, 167, 121, 0.4))",
              }}
            >
              {highlight}
            </span>
            {title.substring(title.indexOf(highlight) + highlight.length)}
          </>
        ) : (
          title
        )}
      </h2>

      {/* Subtitle */}
      {subtitle && (
        <p className="text-sm sm:text-base text-stone-400 max-w-lg leading-relaxed pt-1">
          {subtitle}
        </p>
      )}

      {/* Optional Pill CTA Button */}
      {ctaText && (
        <div className="pt-3">
          {ctaHref ? (
            <Link
              href={ctaHref}
              className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-mono tracking-wide text-stone-200 transition-all duration-300 hover:text-black hover:border-transparent group"
              style={{
                borderColor: "rgba(198, 167, 121, 0.3)",
                background: "rgba(198, 167, 121, 0.04)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--theme-accent, #C6A779)";
                e.currentTarget.style.color = "#141210";
                e.currentTarget.style.boxShadow = "0 0 20px var(--theme-glow, rgba(198, 167, 121, 0.35))";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(198, 167, 121, 0.04)";
                e.currentTarget.style.color = "#EFECE5";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <span>{ctaText}</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          ) : (
            <button
              onClick={onCtaClick}
              className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-mono tracking-wide text-stone-200 transition-all duration-300 hover:text-black hover:border-transparent group"
              style={{
                borderColor: "rgba(198, 167, 121, 0.3)",
                background: "rgba(198, 167, 121, 0.04)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--theme-accent, #C6A779)";
                e.currentTarget.style.color = "#141210";
                e.currentTarget.style.boxShadow = "0 0 20px var(--theme-glow, rgba(198, 167, 121, 0.35))";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(198, 167, 121, 0.04)";
                e.currentTarget.style.color = "#EFECE5";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <span>{ctaText}</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
