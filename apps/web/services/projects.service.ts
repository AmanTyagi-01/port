import { api } from "@/lib/api";
import { PaginationMeta, Project } from "@/types/api";

export interface ListProjectsParams {
  [key: string]: unknown;
  page?: number;
  limit?: number;
  sort?: string;
  search?: string;
  category?: string;
  status?: string;
  isFeatured?: boolean;
}

function buildQuery(params: Record<string, unknown>): string {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      search.set(key, String(value));
    }
  });
  const qs = search.toString();
  return qs ? `?${qs}` : "";
}

export const projectsService = {
  /** Server Component-friendly list call; revalidates every 60s by default. */
  async list(params: ListProjectsParams = {}): Promise<{ items: Project[]; meta?: PaginationMeta }> {
    const qs = buildQuery(params);
    // api.get unwraps `data`, but we also need `meta` — fetch it via a
    // small local request rather than threading meta through the
    // generic client. (List endpoints attach `meta` alongside `data`.)
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5000/api/v1"}/projects${qs}`,
      { next: { revalidate: 60 } }
    );
    const body = await res.json();
    if (!body.success) throw new Error(body.error?.message ?? "Failed to load projects");
    return { items: body.data as Project[], meta: body.meta as PaginationMeta | undefined };
  },

  async getFeatured(limit?: number): Promise<Project[]> {
    return api.get<Project[]>(`/projects/featured${limit ? `?limit=${limit}` : ""}`, {
      next: { revalidate: 60 },
    });
  },

  async getBySlug(slug: string, accessToken?: string): Promise<Project> {
    return api.get<Project>(`/projects/slug/${slug}`, { accessToken, next: { revalidate: 60 } });
  },

  async create(data: Partial<Project>, accessToken: string): Promise<Project> {
    return api.post<Project>("/projects", data, { accessToken });
  },

  async update(id: string, data: Partial<Project>, accessToken: string): Promise<Project> {
    return api.patch<Project>(`/projects/${id}`, data, { accessToken });
  },

  async remove(id: string, accessToken: string): Promise<void> {
    await api.delete<null>(`/projects/${id}`, { accessToken });
  },
};
