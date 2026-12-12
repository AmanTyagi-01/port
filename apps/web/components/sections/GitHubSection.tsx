"use client";

import React, { useEffect, useState } from "react";
import { Github, ExternalLink, GitBranch, Star, Eye, Code, Terminal } from "lucide-react";
import { SectionWrapper } from "@/components/SectionWrapper";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";
import { GitHubProfile, GitHubRepo, GITHUB_USERNAME } from "@/services/github.service";

interface GitHubSectionProps {
  profile?: GitHubProfile | null;
  repos?: GitHubRepo[];
}

export function GitHubSection({ profile: initialProfile, repos: initialRepos }: GitHubSectionProps) {
  const [profile, setProfile] = useState<GitHubProfile | null>(initialProfile || null);
  const [repos, setRepos] = useState<GitHubRepo[]>(initialRepos || []);
  const [modalOpen, setModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("all");
  const [sortBy, setSortBy] = useState<"pushed" | "stars" | "name">("pushed");

  // Fetch live stats & ALL public repositories dynamically
  useEffect(() => {
    if (!profile) {
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`)
        .then((res) => res.json())
        .then((data) => {
          if (data && data.login) {
            setProfile({
              login: data.login,
              name: data.name,
              bio: data.bio,
              avatarUrl: data.avatar_url,
              followers: data.followers,
              following: data.following,
              publicRepos: data.public_repos,
              htmlUrl: data.html_url,
            });
          }
        })
        .catch(() => {});
    }

    if (!repos || repos.length === 0) {
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`)
        .then((res) => res.json())
        .then((data) => {
          if (Array.isArray(data)) {
            setRepos(
              data.map((r: any) => ({
                name: r.name,
                htmlUrl: r.html_url,
                description: r.description,
                stargazersCount: r.stargazers_count,
                forksCount: r.forks_count,
                language: r.language,
                pushedAt: r.pushed_at,
                fork: r.fork,
              }))
            );
          }
        })
        .catch(() => {});
    }
  }, [profile, repos]);

  // Generate simulated realistic contribution grid (28 weeks x 7 days)
  const renderContributionGrid = () => {
    const weeks = 28;
    const days = 7;
    const grid: number[][] = [];

    for (let w = 0; w < weeks; w++) {
      const week: number[] = [];
      for (let d = 0; d < days; d++) {
        const rand = (w * 7 + d * 13) % 17;
        const level = rand > 13 ? 3 : rand > 8 ? 2 : rand > 4 ? 1 : 0;
        week.push(level);
      }
      grid.push(week);
    }
    return grid;
  };

  const contributionGrid = renderContributionGrid();

  const getHeatColor = (level: number) => {
    switch (level) {
      case 3:
        return "#C6A779";
      case 2:
        return "#C6A779";
      case 1:
        return "#2A2118";
      default:
        return "rgba(255, 255, 255, 0.05)";
    }
  };

  const stats = [
    { label: "Public Repos", value: profile?.publicRepos ?? repos.length },
    { label: "Followers", value: profile?.followers ?? 1 },
    { label: "Contributions", value: "320+" },
    { label: "Stars Earned", value: repos.reduce((acc, r) => acc + (r.stargazersCount || 0), 0) },
  ];

  const languagesList = ["all", ...Array.from(new Set(repos.map((r) => r.language).filter(Boolean)))];

  const filteredRepos = repos
    .filter((repo) => {
      const matchesLang = selectedLanguage === "all" || repo.language?.toLowerCase() === selectedLanguage.toLowerCase();
      const matchesQuery =
        repo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (repo.description && repo.description.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesLang && matchesQuery;
    })
    .sort((a, b) => {
      if (sortBy === "stars") return (b.stargazersCount || 0) - (a.stargazersCount || 0);
      if (sortBy === "name") return a.name.localeCompare(b.name);
      return new Date(b.pushedAt || 0).getTime() - new Date(a.pushedAt || 0).getTime();
    });

  return (
    <SectionWrapper id="github" watermarkNumber="09">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Column: Section Heading & CTA */}
        <div className="lg:col-span-5 space-y-6">
          <Reveal>
            <SectionHeader
              eyebrow="GITHUB"
              title="Open Source & Repositories"
              subtitle="Dynamically synchronized with GitHub API to surface all public repositories and metrics."
              ctaText="Browse All Repositories ↗"
              onCtaClick={() => setModalOpen(true)}
            />
          </Reveal>

          <Reveal delay={120}>
            <div className="pt-2 flex flex-wrap gap-2 text-xs font-mono text-stone-400">
              <span className="rounded-full border border-[#C6A779]/20 bg-[#2A2118]/20 px-3 py-1 text-[#C6A779]">
                Python
              </span>
              <span className="rounded-full border border-[#A8B8B0]/20 bg-[#1E2422]/20 px-3 py-1 text-[#D2DED6]">
                JavaScript
              </span>
              <span className="rounded-full border border-yellow-500/20 bg-yellow-950/20 px-3 py-1 text-yellow-300">
                Jupyter
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1">
                FastAPI
              </span>
            </div>
          </Reveal>
        </div>

        {/* Right Column: High-Tech Contribution Visualizer & Repos */}
        <div className="lg:col-span-7 space-y-6">
          {/* Contribution Heat Matrix Card */}
          <Reveal delay={160}>
            <div className="rounded-2xl border border-white/[0.08] bg-[#1E1913]/80 p-5 sm:p-6 backdrop-blur-xl space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] pb-3">
                <a
                  href={`https://github.com/${GITHUB_USERNAME}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-[#C6A779] transition-colors"
                >
                  <Github className="h-4 w-4 text-[#C6A779]" />
                  <span className="font-mono text-xs font-semibold text-white">
                    @{GITHUB_USERNAME}
                  </span>
                </a>
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-stone-500">
                  <span>Less</span>
                  <span className="h-2.5 w-2.5 rounded-sm bg-white/5" />
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#2A2118]" />
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#C6A779]" />
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#C6A779]" />
                  <span>More</span>
                </div>
              </div>

              {/* Responsive Scrollable Activity Grid */}
              <div className="overflow-x-auto pb-2">
                <div className="flex gap-1 min-w-[500px]">
                  {contributionGrid.map((week, wIdx) => (
                    <div key={wIdx} className="flex flex-col gap-1">
                      {week.map((level, dIdx) => (
                        <div
                          key={dIdx}
                          className="h-2.5 w-2.5 rounded-sm transition-colors hover:scale-125"
                          style={{
                            backgroundColor: getHeatColor(level),
                            boxShadow:
                              level === 3 ? "0 0 6px rgba(198, 167, 121,0.6)" : "none",
                          }}
                          title={`Activity level: ${level}`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              {/* Stats Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 border-t border-white/[0.06]">
                {stats.map((stat) => (
                  <div key={stat.label} className="space-y-0.5">
                    <p
                      className="font-mono text-xl font-bold text-white"
                      style={{ fontFamily: "var(--font-numbers)" }}
                    >
                      {stat.value}
                    </p>
                    <p className="font-mono text-[10px] uppercase text-stone-500">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Repositories Quick Grid */}
          <Reveal delay={220}>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-stone-400 uppercase">Top Repositories</span>
                <button
                  onClick={() => setModalOpen(true)}
                  className="font-mono text-xs text-[#C6A779] hover:underline"
                >
                  View All ({repos.length}) →
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {repos.slice(0, 4).map((repo) => (
                  <a
                    key={repo.name}
                    href={repo.htmlUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-xl border border-white/[0.06] bg-[#1B1712]/80 p-4 transition-all duration-300 hover:border-[#C6A779]/40 hover:bg-[#1E1913]"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-mono text-xs font-bold text-white group-hover:text-[#C6A779] transition-colors">
                        {repo.name}
                      </span>
                      <ExternalLink className="h-3 w-3 text-stone-500 group-hover:text-white" />
                    </div>
                    <p className="text-[11px] text-stone-400 line-clamp-2 leading-relaxed mb-3">
                      {repo.description || "Open source repository by Aman Tyagi."}
                    </p>
                    <div className="flex items-center gap-3 font-mono text-[10px] text-stone-500">
                      {repo.language && (
                        <span className="flex items-center gap-1 text-[#D8BE96]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#C6A779]" />
                          {repo.language}
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <Star className="h-2.5 w-2.5" />
                        {repo.stargazersCount || 0}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* ALL REPOSITORIES MODAL */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-4xl rounded-2xl border border-[#C6A779]/30 bg-[#1B1712] p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-mono text-xs uppercase tracking-widest text-[#C6A779]">
                {`// GITHUB / ALL PUBLIC REPOSITORIES (${filteredRepos.length})`}
              </span>
              <button onClick={() => setModalOpen(false)} className="text-stone-400 hover:text-white text-xs font-mono">
                ✕ CLOSE
              </button>
            </div>

            {/* Search, Filter & Sort Controls */}
            <div className="flex flex-wrap items-center gap-3">
              <input
                type="text"
                placeholder="Search repositories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 min-w-[200px] rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-white placeholder-stone-500 focus:border-[#C6A779] focus:outline-none font-mono"
              />

              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-stone-500">Language:</span>
                <select
                  value={selectedLanguage}
                  onChange={(e) => setSelectedLanguage(e.target.value)}
                  className="rounded-lg border border-white/10 bg-[#1B1712] px-2.5 py-1 text-xs font-mono text-stone-300 focus:border-[#C6A779] focus:outline-none"
                >
                  {languagesList.map((lang) => (
                    <option key={lang || "unknown"} value={lang || "all"}>
                      {lang ? lang : "All Languages"}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-stone-500">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e: any) => setSortBy(e.target.value)}
                  className="rounded-lg border border-white/10 bg-[#1B1712] px-2.5 py-1 text-xs font-mono text-stone-300 focus:border-[#C6A779] focus:outline-none"
                >
                  <option value="pushed">Recently Updated</option>
                  <option value="stars">Most Stars</option>
                  <option value="name">Alphabetical</option>
                </select>
              </div>
            </div>

            {/* Repositories Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
              {filteredRepos.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-xl border border-white/10 bg-white/[0.02] p-4 flex flex-col justify-between hover:border-[#C6A779]/40 hover:bg-white/[0.05] transition-all space-y-3"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <h4 className="font-mono text-xs font-bold text-white group-hover:text-[#C6A779] transition-colors truncate">
                        {repo.name}
                      </h4>
                      <ExternalLink className="h-3 w-3 text-stone-500 shrink-0" />
                    </div>
                    <p className="text-[11px] text-stone-400 line-clamp-2 leading-relaxed">
                      {repo.description || "Open source repository."}
                    </p>
                  </div>

                  <div className="flex items-center justify-between font-mono text-[10px] text-stone-500 pt-2 border-t border-white/[0.06]">
                    {repo.language ? (
                      <span className="text-[#D8BE96]">{repo.language}</span>
                    ) : (
                      <span>Code</span>
                    )}
                    <div className="flex items-center gap-2">
                      <span className="flex items-center gap-0.5">
                        <Star className="h-2.5 w-2.5" />
                        {repo.stargazersCount || 0}
                      </span>
                      <span className="flex items-center gap-0.5">
                        <GitBranch className="h-2.5 w-2.5" />
                        {repo.forksCount || 0}
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </SectionWrapper>
  );
}
