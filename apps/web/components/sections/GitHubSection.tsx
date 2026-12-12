"use client";
import React from "react";
import { motion } from "framer-motion";
import { Github, Star, GitBranch, ArrowUpRight } from "lucide-react";
import { EditorialSection, FlowHeading, Counter, fadeUp, ease } from "@/components/Editorial";
import { GitHubProfile, GitHubRepo } from "@/services/github.service";

export function GitHubSection({ profile, repos }: { profile?: GitHubProfile | null; repos?: GitHubRepo[] }) {
  const topRepos = [...(repos ?? [])].sort((a, b) => (b.stargazersCount ?? 0) - (a.stargazersCount ?? 0)).slice(0, 6);
  return (
    <EditorialSection id="github" number="09" eyebrow="Open source" tone="ivory">
      <FlowHeading text="Code in" italicWord="public" className="text-5xl sm:text-7xl lg:text-8xl" />
      <div className="mt-14 flex flex-wrap items-end gap-x-16 gap-y-8">
        {profile && (
          <>
            <div><Counter value={profile.publicRepos} className="font-serif text-6xl text-[#0A0D0B]" /><p className="mt-2 font-mono text-[11px] uppercase tracking-[0.25em] text-[#178A63]">Public repos</p></div>
            <div><Counter value={profile.followers} className="font-serif text-6xl text-[#0A0D0B]" /><p className="mt-2 font-mono text-[11px] uppercase tracking-[0.25em] text-[#178A63]">Followers</p></div>
          </>
        )}
        <motion.a {...fadeUp} transition={{ duration: 0.85, ease }} href="https://github.com/AmanTyagi-01" target="_blank" rel="noopener noreferrer" className="editorial-link inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-[#0A0D0B]">
          <Github className="h-4 w-4" /> @AmanTyagi-01 <ArrowUpRight className="h-4 w-4" />
        </motion.a>
      </div>
      {topRepos.length > 0 && (
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {topRepos.map((repo, i) => (
            <motion.a key={repo.name} {...fadeUp} transition={{ duration: 0.85, delay: (i % 3) * 0.1, ease }} href={repo.htmlUrl} target="_blank" rel="noopener noreferrer"
              className="editorial-card block rounded-[1.75rem] border border-[#0A0D0B]/12 bg-white/60 p-8">
              <h3 className="font-serif text-2xl italic text-[#0A0D0B]" style={{ fontFamily: "var(--font-serif, Georgia, serif)" }}>{repo.name}</h3>
              {repo.description && <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-neutral-600">{repo.description}</p>}
              <p className="mt-6 flex items-center gap-5 font-mono text-xs text-neutral-500">
                {repo.language && <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#34C08D]" />{repo.language}</span>}
                <span className="flex items-center gap-1"><Star className="h-3.5 w-3.5" />{repo.stargazersCount ?? 0}</span>
                <span className="flex items-center gap-1"><GitBranch className="h-3.5 w-3.5" />{repo.forksCount ?? 0}</span>
              </p>
            </motion.a>
          ))}
        </div>
      )}
    </EditorialSection>
  );
}
