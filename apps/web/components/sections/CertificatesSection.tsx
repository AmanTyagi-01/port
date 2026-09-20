"use client";

import React, { useState } from "react";
import { Award, CheckCircle, ExternalLink, X, ShieldCheck } from "lucide-react";
import { SectionWrapper } from "@/components/SectionWrapper";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";
import { Certificate } from "@/types/api";

interface CertificatesSectionProps {
  items?: Certificate[];
}

export function CertificatesSection({ items }: CertificatesSectionProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  // Real verified certificates extracted from PDF & image uploads
  const realCertificates = [
    {
      title: "AWS Certified Cloud Practitioner (CLF-C02) Cert Prep: 1 Cloud Concepts",
      issuer: "LinkedIn Learning",
      date: "Sep 18, 2025",
      category: "cloud",
      credentialId: "6ab69bca0737a1d35948731ab4e9909c101458309dd88846efe32e2e9c3fc0a7",
      skills: ["Amazon Web Services (AWS)", "Cloud Computing"],
      assetUrl: "/uploads/certificates/certificates.pdf",
    },
    {
      title: "Docker for Beginners: a Hands-On Practice Course (+12 hours)",
      issuer: "Udemy",
      date: "Sep 13, 2025",
      category: "devops",
      credentialId: "UC-19b51254-5903-4bc7-b21a-ab1cc98a1d3f",
      skills: ["Docker", "Containers", "DevOps"],
      assetUrl: "/uploads/certificates/docker-beginners.jpg",
    },
    {
      title: "Python Object-Oriented Programming",
      issuer: "LinkedIn Learning",
      date: "Sep 18, 2025",
      category: "programming",
      credentialId: "8f22f720a30a7a0408ac0807c5e665c41bdaa67945ae77143482dd85e4673bac",
      skills: ["Python", "Object-Oriented Programming (OOP)"],
      assetUrl: "/uploads/certificates/python-oop.png",
    },
    {
      title: "SQL for Data Analysis",
      issuer: "LinkedIn Learning",
      date: "Sep 18, 2025",
      category: "data",
      credentialId: "4edc832600cac6479972be859c09d39fa3195660d568cf8a733fdd51f13bb04f",
      skills: ["Data Analysis", "SQL"],
      assetUrl: "/uploads/certificates/certificates.pdf",
    },
    {
      title: "2025 Data Structures Using Python",
      issuer: "Udemy",
      date: "Sep 13, 2025",
      category: "programming",
      credentialId: "UC-c3940fb3-6515-4e31-a7e5-86ef963fa8f4",
      skills: ["Python", "Data Structures", "Algorithms"],
      assetUrl: "/uploads/certificates/dsa-python.jpg",
    },
    {
      title: "Introduction to Front End Development",
      issuer: "Simplilearn SkillUp",
      date: "Aug 31, 2025",
      category: "web-development",
      credentialId: "8886713",
      skills: ["HTML", "CSS", "JavaScript", "Frontend"],
      assetUrl: "/uploads/certificates/frontend-intro.jpg",
    },
  ];

  const categories = [
    { id: "all", label: "All Categories" },
    { id: "cloud", label: "Cloud" },
    { id: "devops", label: "DevOps" },
    { id: "programming", label: "Programming" },
    { id: "data", label: "Data" },
    { id: "web-development", label: "Web Development" },
  ];

  const filteredCerts = realCertificates.filter((cert) => {
    const matchesCategory = selectedCategory === "all" || cert.category === selectedCategory;
    const matchesSearch =
      cert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cert.issuer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cert.skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <SectionWrapper id="certificates" watermarkNumber="06">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Column: Title and CTA */}
        <div className="lg:col-span-5 space-y-6">
          <Reveal>
            <SectionHeader
              eyebrow="CERTIFICATES"
              title="Certifications & Achievements"
              subtitle="Verified professional certifications and coursework validating technical expertise."
              ctaText="View All 6 Certificates"
              onCtaClick={() => setModalOpen(true)}
            />
          </Reveal>
        </div>

        {/* Center/Right Column: Interactive Certificate Display */}
        <div className="lg:col-span-7 flex flex-col md:flex-row items-center justify-between gap-8">
          <Reveal delay={120} className="w-full max-w-sm flex justify-center">
            <div
              onClick={() => setModalOpen(true)}
              className="relative w-64 sm:w-72 h-80 rounded-2xl border border-emerald-500/40 bg-[#0d1611]/95 p-5 shadow-2xl backdrop-blur-2xl transition-all duration-300 hover:scale-105 hover:border-emerald-400 hover:shadow-[0_0_35px_rgba(0,255,136,0.2)] cursor-pointer flex flex-col justify-between"
            >
              <div className="text-center space-y-2 border-b border-white/[0.08] pb-3">
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-950/50 text-[#00ff88]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#00ff88]">
                    VERIFIED CREDENTIAL PORTFOLIO
                  </span>
                  <h4 className="text-xs font-bold text-white tracking-tight">
                    AWS, Docker, Python &amp; SQL Certifications
                  </h4>
                </div>
              </div>

              <div className="py-2 text-center space-y-1">
                <p className="text-[10px] text-zinc-500">Issued to</p>
                <p className="text-sm font-bold text-white font-mono tracking-wide">Aman Tyagi</p>
                <p className="text-[10px] text-zinc-400">6 Verified Technical Certifications</p>
              </div>

              <div className="pt-2 border-t border-white/[0.08] flex items-center justify-between text-[10px] font-mono text-zinc-500">
                <span>AWS • DOCKER • PYTHON</span>
                <span className="text-emerald-400 flex items-center gap-1">
                  <CheckCircle className="h-3 w-3" /> VERIFIED
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={200} className="md:max-w-xs">
            <div className="text-left md:text-right border-l-2 md:border-l-0 md:border-r-2 border-emerald-500/40 pl-4 md:pl-0 md:pr-4 space-y-2">
              <p className="font-serif italic text-2xl sm:text-3xl text-zinc-300 leading-tight">
                &ldquo;Continuous <br />
                <span className="text-white">Learning</span> <br />
                <span
                  style={{
                    color: "var(--theme-accent, #00ff88)",
                    textShadow: "0 0 20px rgba(0, 255, 136, 0.4)",
                  }}
                >
                  Continuous
                </span> <br />
                Growth&rdquo;
              </p>
              <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 pt-2">
                {"// LIFELONG PRACTICE"}
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      {/* All Certificates Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-3xl rounded-2xl border border-emerald-500/30 bg-[#0a0e0c] p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-mono text-xs uppercase tracking-widest text-[#00ff88]">
                {`// CERTIFICATIONS & CREDENTIALS (${filteredCerts.length})`}
              </span>
              <button onClick={() => setModalOpen(false)} className="text-zinc-400 hover:text-white text-xs font-mono">
                ✕ CLOSE
              </button>
            </div>

            {/* Search and Category Filters */}
            <div className="flex flex-wrap items-center gap-3">
              <input
                type="text"
                placeholder="Search certificates..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 min-w-[200px] rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-white placeholder-zinc-500 focus:border-[#00ff88] focus:outline-none font-mono"
              />

              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`rounded-lg px-2.5 py-1 text-[10px] font-mono transition-colors ${
                      selectedCategory === cat.id
                        ? "bg-[#00ff88] text-black font-bold"
                        : "bg-white/[0.05] text-zinc-400 hover:text-white"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4 pt-2">
              {filteredCerts.map((cert) => (
                <div
                  key={cert.credentialId}
                  className="rounded-xl border border-white/10 bg-white/[0.02] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-emerald-500/40 transition-colors"
                >
                  <div className="space-y-1 max-w-lg">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-sm font-bold text-white">{cert.title}</h4>
                    </div>
                    <p className="text-xs text-zinc-400">{cert.issuer}</p>
                    <p className="text-[10px] text-zinc-500 font-mono">
                      Issued: {cert.date} · Credential ID: {cert.credentialId.slice(0, 24)}...
                    </p>
                    <div className="flex flex-wrap gap-1 pt-1">
                      {cert.skills.map((s) => (
                        <span key={s} className="rounded bg-emerald-950/60 px-2 py-0.5 text-[9px] font-mono text-[#00ff88] border border-emerald-500/30">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <a
                    href={cert.assetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-950/40 px-3 py-1.5 text-xs font-mono text-[#00ff88] hover:bg-[#00ff88] hover:text-black transition-all shrink-0"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>View Certificate</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </SectionWrapper>
  );
}
