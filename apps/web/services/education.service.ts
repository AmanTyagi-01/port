import { Education } from "@/types/api";

export const educationService = {
  async list(): Promise<Education[]> {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5000/api/v1"}/education?sort=-startDate&limit=50`,
      { next: { revalidate: 300 } }
    );
    const body = await res.json();
    if (!body.success) throw new Error(body.error?.message ?? "Failed to load education");
    return body.data as Education[];
  },
};
