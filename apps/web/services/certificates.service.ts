import { Certificate } from "@/types/api";

export const certificatesService = {
  async list(): Promise<Certificate[]> {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5000/api/v1"}/certificates?sort=-issueDate&limit=50`,
      { next: { revalidate: 300 } }
    );
    const body = await res.json();
    if (!body.success) throw new Error(body.error?.message ?? "Failed to load certificates");
    return body.data as Certificate[];
  },
};
