"use client";

import React, { useState } from "react";
import { Download, ExternalLink, FileText, Eye, X } from "lucide-react";
import { SectionWrapper } from "@/components/SectionWrapper";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";

export function ResumeSection() {
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <SectionWrapper id="resume" watermarkNumber="07">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Column: Heading, Subtitle & Action Buttons */}
        <div className="lg:col-span-5 space-y-6">
          <Reveal>
            <SectionHeader
              eyebrow="RESUME"
              title="My Resume"
              subtitle="Download my resume or view it online to know more about my skills, education and experience."
            />
          </Reveal>

          <Reveal delay={120}>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#C6A779]/40 bg-white/[0.02] px-6 py-2.5 text-xs font-mono font-medium text-white transition-all duration-300 hover:border-[#C6A779] hover:bg-white/[0.08]"
              >
                <Eye className="h-4 w-4 text-[#C6A779]" />
                <span>View Resume</span>
              </a>

              <a
                href="/resume.pdf"
                download="Aman_Tyagi_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-mono font-semibold text-black transition-all duration-300 hover:scale-105 shadow-md"
                style={{
                  background: "var(--theme-accent, #C6A779)",
                  boxShadow: "0 0 20px rgba(198, 167, 121, 0.35)",
                }}
              >
                <Download className="h-4 w-4" />
                <span>Download PDF</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={180}>
            <div className="pt-2 font-mono text-xs text-stone-500 space-y-1">
              <p>• ATS-Optimized Format</p>
              <p>• Updated for 2026 Opportunities</p>
              <p>• Full-Stack &amp; AI Focus</p>
            </div>
          </Reveal>
        </div>

        {/* Center: Clean Realistic Document Mockup */}
        <div className="lg:col-span-4 flex justify-center">
          <Reveal delay={200}>
            <div
              onClick={() => setPreviewOpen(true)}
              className="group relative w-64 sm:w-72 rounded-xl bg-[#f8fafc] text-stone-900 p-5 shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-[0_0_35px_rgba(198, 167, 121,0.3)] cursor-pointer select-none"
              style={{
                boxShadow: "0 20px 40px -10px rgba(0,0,0,0.8), 0 0 15px rgba(255,255,255,0.1)",
              }}
            >
              {/* Document Header */}
              <div className="border-b border-stone-200 pb-3 text-center space-y-0.5">
                <h3 className="text-base font-extrabold tracking-tight text-black">
                  AMAN TYAGI
                </h3>
                <p className="font-mono text-[10px] font-semibold text-stone-600">
                  Software Developer &amp; AI Engineer
                </p>
                <p className="text-[8px] text-stone-500">
                  tyagiaman202@gmail.com • github.com/AmanTyagi-01
                </p>
              </div>

              {/* Document Body Blocks */}
              <div className="mt-3 space-y-3 font-sans text-[9px] text-stone-700">
                {/* Education */}
                <div className="space-y-1">
                  <h4 className="font-mono text-[9px] font-bold text-black uppercase tracking-wider border-b border-stone-100 pb-0.5">
                    Education
                  </h4>
                  <div className="flex justify-between font-medium">
                    <span>B.Tech in Computer Science</span>
                    <span className="font-mono text-[8px]">2025–2029</span>
                  </div>
                  <p className="text-[8px] text-stone-500">
                    Focus on Algorithms, AI &amp; Web Systems
                  </p>
                </div>

                {/* Experience */}
                <div className="space-y-1">
                  <h4 className="font-mono text-[9px] font-bold text-black uppercase tracking-wider border-b border-stone-100 pb-0.5">
                    Experience
                  </h4>
                  <div>
                    <span className="font-semibold">Python Developer Intern</span>
                    <p className="text-[8px] text-stone-500">
                      InternSpark • Backend microservices &amp; automation
                    </p>
                  </div>
                  <div>
                    <span className="font-semibold">Web Development Intern</span>
                    <p className="text-[8px] text-stone-500">
                      Thiranex • Web interfaces &amp; REST API integration
                    </p>
                  </div>
                </div>

                {/* Technical Skills */}
                <div className="space-y-1">
                  <h4 className="font-mono text-[9px] font-bold text-black uppercase tracking-wider border-b border-stone-100 pb-0.5">
                    Skills
                  </h4>
                  <p className="text-[8px] leading-tight text-stone-600">
                    React, Next.js, Node.js, Python, FastAPI, Docker, PostgreSQL, MongoDB, Git
                  </p>
                </div>
              </div>

              {/* Hover Badge */}
              <div className="absolute inset-0 rounded-xl bg-[#2A2118]/20 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="rounded-full bg-black/80 px-3 py-1 text-xs font-mono text-[#C6A779] border border-[#C6A779]/50">
                  Click to Expand
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right Column: Editorial Quote */}
        <div className="lg:col-span-3 flex justify-center lg:justify-end">
          <Reveal delay={260}>
            <div className="max-w-xs text-right border-r-2 border-[#C6A779]/40 pr-4 space-y-2">
              <p className="font-serif italic text-2xl sm:text-3xl text-stone-300 leading-tight">
                &ldquo;A snapshot <br />
                <span className="text-white">of my journey,</span> <br />
                <span
                  style={{
                    color: "var(--theme-accent, #C6A779)",
                    textShadow: "0 0 20px rgba(198, 167, 121, 0.4)",
                  }}
                >
                  skills
                </span> <br />
                and goals.&rdquo;
              </p>
              <p className="font-mono text-[10px] uppercase tracking-widest text-stone-500 pt-2">
                {"// ATS VERIFIED"}
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Resume Fullscreen Preview Modal */}
      {previewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-2xl rounded-2xl border border-[#C6A779]/30 bg-[#1B1712] p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-mono text-xs uppercase tracking-widest text-[#C6A779]">
                {"// RESUME DOCUMENT VIEWER"}
              </span>
              <button
                onClick={() => setPreviewOpen(false)}
                className="text-stone-400 hover:text-white text-xs font-mono"
              >
                ✕ CLOSE
              </button>
            </div>

            <div className="bg-[#f8fafc] text-stone-900 rounded-xl p-6 sm:p-8 space-y-5">
              <div className="border-b border-stone-300 pb-4 text-center space-y-1">
                <h2 className="text-2xl font-bold text-black tracking-tight">AMAN TYAGI</h2>
                <p className="text-sm font-semibold text-stone-700">Software Developer &amp; AI Engineer</p>
                <p className="text-xs text-stone-500 font-mono">
                  tyagiaman202@gmail.com • Jaipur, India • github.com/AmanTyagi-01
                </p>
              </div>

              <div className="space-y-4 text-xs text-stone-800 leading-relaxed">
                <div>
                  <h3 className="font-mono font-bold text-xs uppercase tracking-wider text-black border-b border-stone-200 pb-1 mb-2">
                    Education
                  </h3>
                  <div className="flex justify-between font-semibold">
                    <span>Jaipur National University</span>
                    <span className="font-mono text-xs">2025 — 2029</span>
                  </div>
                  <p className="text-stone-600">B.Tech in Computer Science and Engineering</p>
                </div>

                <div>
                  <h3 className="font-mono font-bold text-xs uppercase tracking-wider text-black border-b border-stone-200 pb-1 mb-2">
                    Internship Experience
                  </h3>
                  <div className="space-y-2">
                    <div>
                      <div className="flex justify-between font-semibold">
                        <span>InternSpark — Python Developer Intern</span>
                        <span className="font-mono text-xs">Jun 2026 — Present</span>
                      </div>
                      <p className="text-stone-600">Developing backend microservices and automation scripts with Python and FastAPI.</p>
                    </div>
                    <div>
                      <div className="flex justify-between font-semibold">
                        <span>Thiranex — Web Development Intern</span>
                        <span className="font-mono text-xs">Jun 2026 — Jul 2026</span>
                      </div>
                      <p className="text-stone-600">Built responsive web interfaces using HTML, CSS, JavaScript, and REST APIs.</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-mono font-bold text-xs uppercase tracking-wider text-black border-b border-stone-200 pb-1 mb-2">
                    Key Projects
                  </h3>
                  <p><strong>NEXUS AI:</strong> Full-stack SaaS productivity platform with React 19, FastAPI, PostgreSQL, and Docker.</p>
                  <p><strong>AI Resume Analyzer:</strong> NLP-powered resume parsing and scoring system benchmarking role criteria.</p>
                  <p><strong>Smart Energy Meter:</strong> IoT hardware power tracking system with live telemetry.</p>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <a
                href="/resume"
                download="Aman_Tyagi_Resume.pdf"
                className="rounded-full px-5 py-2 text-xs font-mono font-semibold bg-[#C6A779] text-black"
              >
                Download PDF
              </a>
            </div>
          </div>
        </div>
      )}
    </SectionWrapper>
  );
}
