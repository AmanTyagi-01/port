import { githubService, GITHUB_USERNAME } from "@/services/github.service";
import { Reveal } from "@/components/Reveal";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "GitHub" };

export default async function GitHubDashboardPage() {
  const [profile, repos] = await Promise.all([githubService.getProfile(), githubService.getRepos()]);

  const ownRepos = repos.filter((r) => !r.fork).sort((a, b) => b.stargazersCount - a.stargazersCount);
  const languages = Array.from(new Set(ownRepos.map((r) => r.language).filter(Boolean))) as string[];

  return (
    <div className="px-5 pb-24 pt-32 sm:px-8 sm:pb-32">
      <div className="mx-auto max-w-[1400px]">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em]" style={{ color: "var(--theme-accent)" }}>
          GitHub
        </p>
        <h1 className="mb-2 text-3xl font-bold sm:text-4xl" style={{ fontFamily: "var(--font-heading)" }}>
          Live from {GITHUB_USERNAME}
        </h1>

        {!profile ? (
          <p className="mt-8 max-w-md text-sm text-neutral-500">
            Couldn&apos;t reach the GitHub API right now (it may be rate-limited or temporarily unavailable).
            Visit{" "}
            <a href={`https://github.com/${GITHUB_USERNAME}`} target="_blank" rel="noopener noreferrer" className="underline">
              github.com/{GITHUB_USERNAME}
            </a>{" "}
            directly in the meantime.
          </p>
        ) : (
          <>
            <Reveal className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { label: "Public Repos", value: profile.publicRepos },
                { label: "Followers", value: profile.followers },
                { label: "Following", value: profile.following },
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center">
                  <p className="font-mono text-3xl font-bold" style={{ color: "var(--theme-accent)", fontFamily: "var(--font-numbers)" }}>
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-wide text-neutral-500">{stat.label}</p>
                </div>
              ))}
            </Reveal>

            {languages.length > 0 && (
              <Reveal delay={100} className="mt-10">
                <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-500">Languages</h2>
                <div className="flex flex-wrap gap-2">
                  {languages.map((lang) => (
                    <span key={lang} className="rounded-md bg-white/[0.06] px-3 py-1 text-xs font-mono text-neutral-300">
                      {lang}
                    </span>
                  ))}
                </div>
              </Reveal>
            )}

            <Reveal delay={150} className="mt-10">
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-neutral-500">Repositories</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {ownRepos.map((repo) => (
                  <a
                    key={repo.name}
                    href={repo.htmlUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-5 transition-transform hover:-translate-y-1"
                  >
                    <h3 className="mb-1 font-mono text-sm font-semibold text-neutral-200">{repo.name}</h3>
                    {repo.description && <p className="mb-3 line-clamp-2 text-xs text-neutral-500">{repo.description}</p>}
                    <div className="flex items-center gap-3 font-mono text-[11px] text-neutral-600">
                      {repo.language && <span>{repo.language}</span>}
                      <span>★ {repo.stargazersCount}</span>
                      <span>⑂ {repo.forksCount}</span>
                    </div>
                  </a>
                ))}
              </div>
            </Reveal>
          </>
        )}
      </div>
    </div>
  );
}
