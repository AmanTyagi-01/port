"use client";
import React from "react";
import { EditorialSection } from "@/components/Editorial";

interface SectionWrapperProps { id: string; watermarkNumber?: string; className?: string; children: React.ReactNode; }

export function SectionWrapper({ id, watermarkNumber = "00", className = "", children }: SectionWrapperProps) {
  const tone = parseInt(watermarkNumber, 10) % 2 === 0 ? "obsidian" : "ivory";
  return (
    <div className={className}>
      <EditorialSection id={id} number={watermarkNumber} eyebrow={id.replace(/-/g, " ")} tone={tone}>{children}</EditorialSection>
    </div>
  );
}
