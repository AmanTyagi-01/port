import { GalleryItem } from "@/types/api";

export const galleryService = {
  async list(): Promise<GalleryItem[]> {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5000/api/v1"}/gallery?sort=order&limit=100`,
      { next: { revalidate: 300 } }
    );
    const body = await res.json();
    if (!body.success) throw new Error(body.error?.message ?? "Failed to load gallery");
    return body.data as GalleryItem[];
  },
};
