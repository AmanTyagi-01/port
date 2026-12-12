"use client";

import React from "react";

interface SectionWrapperProps {
  id: string;
  watermarkNumber?: string;
  className?: string;
  children: React.ReactNode;
}

export function SectionWrapper({
  id,
  watermarkNumber,
  className = "",
  children,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      data-section={id}
      className={`relative min-h-[90vh] flex flex-col justify-center px-5 py-24 sm:px-8 sm:py-32 lg:px-12 border-b border-white/[0.04] ${className}`}
    >
      <div className="relative mx-auto w-full max-w-[1400px] z-10">
        {children}
      </div>

      {watermarkNumber && (
        <div
          className="pointer-events-none absolute bottom-6 right-6 sm:bottom-10 sm:right-12 z-0 select-none font-mono text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tighter opacity-20 text-stone-500"
          style={{ fontFamily: "var(--font-numbers)" }}
          aria-hidden="true"
        >
          {watermarkNumber}
        </div>
      )}
    </section>
  );
}
