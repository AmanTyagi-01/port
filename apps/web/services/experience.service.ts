import { Experience } from "@/types/api";

export const experienceService = {
  async list(): Promise<Experience[]> {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5000/api/v1"}/experience?sort=-startDate&limit=50`,
      { next: { revalidate: 300 } }
    );
    const body = await res.json();
    if (!body.success) throw new Error(body.error?.message ?? "Failed to load experience");
    return body.data as Experience[];
  },
};
