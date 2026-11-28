export interface GitHubProfile {
  login: string;
  name: string | null;
  bio: string | null;
  avatarUrl: string;
  followers: number;
  following: number;
  publicRepos: number;
  htmlUrl: string;
}

export interface GitHubRepo {
  name: string;
  htmlUrl: string;
  description: string | null;
  stargazersCount: number;
  forksCount: number;
  language: string | null;
  pushedAt: string;
  fork: boolean;
}

const GITHUB_USERNAME = "AmanTyagi-01";

/**
 * Fetches real public data directly from GitHub's REST API. No auth
 * token is required for public profile/repo data, so this can run at
 * build/request time without any credentials. Rate-limited to 60
 * requests/hour per IP when unauthenticated — fine for a personal
 * portfolio with ISR caching (see `revalidate` below), but if this
 * starts getting rate-limited in production, add a `GITHUB_TOKEN`
 * env var and an `Authorization: Bearer` header to raise the limit
 * to 5,000/hour.
 */
export const githubService = {
  async getProfile(): Promise<GitHubProfile | null> {
    try {
      const res = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
        next: { revalidate: 3600 },
        headers: { Accept: "application/vnd.github+json" },
      });
      if (!res.ok) return null;
      const data = await res.json();
      return {
        login: data.login,
        name: data.name,
        bio: data.bio,
        avatarUrl: data.avatar_url,
        followers: data.followers,
        following: data.following,
        publicRepos: data.public_repos,
        htmlUrl: data.html_url,
      };
    } catch {
      return null;
    }
  },

  async getRepos(): Promise<GitHubRepo[]> {
    try {
      const res = await fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=pushed&per_page=12`,
        { next: { revalidate: 3600 }, headers: { Accept: "application/vnd.github+json" } }
      );
      if (!res.ok) return [];
      const data = await res.json();
      return (data as Record<string, unknown>[]).map((r) => ({
        name: r.name as string,
        htmlUrl: r.html_url as string,
        description: r.description as string | null,
        stargazersCount: r.stargazers_count as number,
        forksCount: r.forks_count as number,
        language: r.language as string | null,
        pushedAt: r.pushed_at as string,
        fork: r.fork as boolean,
      }));
    } catch {
      return [];
    }
  },
};

export { GITHUB_USERNAME };
