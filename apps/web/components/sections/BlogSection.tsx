"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Tag, X } from "lucide-react";
import { SectionWrapper } from "@/components/SectionWrapper";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";
import { BlogPost } from "@/types/api";

interface BlogSectionProps {
  posts?: BlogPost[];
}

interface DisplayArticle {
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  readTime: string;
  date: string;
  slug: string;
}

export function BlogSection({ posts }: BlogSectionProps) {
  const [modalOpen, setModalOpen] = useState(false);

  // Exact featured articles matching reference image Panel 10
  const featuredArticles: DisplayArticle[] = [
    {
      title: "The Future of AI in Everyday Life",
      excerpt:
        "How ambient machine intelligence, localized LLMs, and multi-agent workflows are shifting from experimental demos into everyday digital products.",
      category: "AI & Future Tech",
      tags: ["#AI", "#Technology"],
      readTime: "7 min read",
      date: "Aug 2026",
      slug: "future-of-ai-everyday-life",
    },
    {
      title: "Building NEXUS AI: Lessons from a Production-Grade Architecture",
      excerpt:
        "Why student projects shouldn't stop at 'works on my machine' — strict layered backends, typed contracts between FastAPI and React, and automated CI/CD.",
      category: "Engineering Architecture",
      tags: ["#Architecture", "#FastAPI", "#React"],
      readTime: "6 min read",
      date: "Jul 2026",
      slug: "building-nexus-ai",
    },
    {
      title: "Why Ownership Checks Must Return 404, Not 403",
      excerpt:
        "Security implications in multi-tenant APIs: why returning 403 Forbidden leaks the existence of private resources, and how 404 preserves anonymity.",
      category: "Security & Systems",
      tags: ["#Security", "#APIs"],
      readTime: "4 min read",
      date: "Jun 2026",
      slug: "ownership-checks-404-not-403",
    },
  ];

  return (
    <SectionWrapper id="blog" watermarkNumber="08">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Column: Heading and CTA */}
        <div className="lg:col-span-5 space-y-6">
          <Reveal>
            <SectionHeader
              eyebrow="BLOG"
              title="Latest Articles"
              subtitle="Thoughts, tutorials and insights on technology, development and beyond."
              ctaText="View All Articles"
              onCtaClick={() => setModalOpen(true)}
            />
          </Reveal>
        </div>

        {/* Right Column: Featured Editorial Article Cards */}
        <div className="lg:col-span-7 space-y-6">
          {/* Main Hero Card from Reference Image */}
          <Reveal delay={120}>
            <div
              onClick={() => setModalOpen(true)}
              className="group relative rounded-2xl border border-white/[0.08] bg-[#1E1913]/80 p-6 backdrop-blur-xl transition-all duration-300 hover:border-[#C6A779]/40 hover:bg-[#211B14] hover:shadow-[0_0_30px_rgba(198, 167, 121,0.12)] cursor-pointer"
            >
              {/* Abstract Tech Graphic Thumbnail (NO HUMAN IMAGERY) */}
              <div className="relative mb-5 h-48 w-full overflow-hidden rounded-xl border border-[#C6A779]/20 bg-[#070d0a] p-5 flex flex-col justify-between">
                <div
                  className="absolute inset-0 opacity-25"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 70% 30%, rgba(198, 167, 121, 0.35) 0%, transparent 60%)",
                  }}
                />
                <div className="relative z-10 flex justify-between items-center font-mono text-[10px] text-stone-400">
                  <span className="flex items-center gap-1.5 text-[#C6A779]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C6A779] animate-pulse" />
                    FEATURED PUBLICATION
                  </span>
                  <span>{featuredArticles[0].date}</span>
                </div>

                {/* Abstract Neural Grid Graphic */}
                <div className="relative z-10 flex items-center justify-center py-4">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-xl border border-[#D8BE96]/40 bg-[#2A2118]/40 flex items-center justify-center text-[#C6A779]">
                      AI
                    </div>
                    <div className="h-0.5 w-12 bg-gradient-to-r from-[#D8BE96] to-[#BCCBC2]" />
                    <div className="h-10 w-10 rounded-xl border border-[#BCCBC2]/40 bg-[#1E2422]/40 flex items-center justify-center text-[#D2DED6]">
                      OS
                    </div>
                  </div>
                </div>

                <div className="relative z-10 flex items-center justify-between font-mono text-[11px] text-stone-400">
                  <div className="flex gap-2">
                    {featuredArticles[0].tags.map((tag) => (
                      <span key={tag} className="text-[#C6A779]">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="flex items-center gap-1 text-stone-400">
                    <Clock className="h-3 w-3 text-[#D8BE96]" />
                    {featuredArticles[0].readTime}
                  </span>
                </div>
              </div>

              {/* Title & Excerpt */}
              <div className="space-y-2">
                <h3
                  className="text-xl font-bold text-white tracking-tight group-hover:text-[#C6A779] transition-colors"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {featuredArticles[0].title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
                  {featuredArticles[0].excerpt}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-stone-400">
                <span className="text-stone-500">Read Article</span>
                <div className="flex items-center gap-1 text-[#C6A779] group-hover:translate-x-1 transition-transform">
                  <span>Explore</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* All Articles Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-2xl rounded-2xl border border-[#C6A779]/30 bg-[#1B1712] p-6 shadow-2xl space-y-5 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-mono text-xs uppercase tracking-widest text-[#C6A779]">
                {"// ARTICLES & WRITING"}
              </span>
              <button
                onClick={() => setModalOpen(false)}
                className="text-stone-400 hover:text-white text-xs font-mono"
              >
                ✕ CLOSE
              </button>
            </div>

            <div className="space-y-4">
              {featuredArticles.map((article) => (
                <div
                  key={article.slug}
                  className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-2 hover:border-[#C6A779]/40 transition-colors"
                >
                  <div className="flex justify-between items-center text-xs font-mono text-stone-500">
                    <span className="text-[#C6A779]">{article.category}</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h4 className="text-base font-bold text-white">{article.title}</h4>
                  <p className="text-xs text-stone-400">{article.excerpt}</p>
                  <div className="pt-2 flex justify-between items-center text-[11px] font-mono">
                    <div className="flex gap-2">
                      {article.tags.map((t) => (
                        <span key={t} className="text-[#D8BE96]">{t}</span>
                      ))}
                    </div>
                    <Link
                      href={`/blog`}
                      className="text-white hover:text-[#C6A779] flex items-center gap-1"
                    >
                      Read full post →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </SectionWrapper>
  );
}
