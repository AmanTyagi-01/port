import { api } from "@/lib/api";
import { BlogPost, PaginationMeta } from "@/types/api";

export const blogService = {
  async list(params: { page?: number; limit?: number; search?: string } = {}): Promise<{
    items: BlogPost[];
    meta?: PaginationMeta;
  }> {
    const search = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) search.set(key, String(value));
    });
    const qs = search.toString();
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5000/api/v1"}/blog${qs ? `?${qs}` : ""}`,
      { next: { revalidate: 120 } }
    );
    const body = await res.json();
    if (!body.success) throw new Error(body.error?.message ?? "Failed to load blog posts");
    return { items: body.data as BlogPost[], meta: body.meta as PaginationMeta | undefined };
  },

  /**
   * Always increments the post's view count (the backend's
   * GET /blog/slug/:slug has that side effect by design). Callers
   * that need the post for both generateMetadata() and the page body
   * must wrap this in React's cache() at the call site so it only
   * actually runs once per request — see app/blog/[slug]/page.tsx.
   */
  async getBySlug(slug: string, accessToken?: string): Promise<BlogPost> {
    return api.get<BlogPost>(`/blog/slug/${slug}`, { accessToken, next: { revalidate: 0 } });
  },
};

