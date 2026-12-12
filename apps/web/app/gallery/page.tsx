import { galleryService } from "@/services/gallery.service";
import { Reveal } from "@/components/Reveal";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Gallery" };

export default async function GalleryPage() {
  const items = await galleryService.list().catch(() => []);

  return (
    <div className="px-5 pb-24 pt-32 sm:px-8 sm:pb-32">
      <div className="mx-auto max-w-[1400px]">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em]" style={{ color: "var(--theme-accent)" }}>
          Gallery
        </p>
        <h1 className="mb-12 text-3xl font-bold sm:text-4xl" style={{ fontFamily: "var(--font-heading)" }}>
          Behind the build
        </h1>

        {items.length === 0 ? (
          <p className="text-sm text-neutral-500">No gallery items published yet.</p>
        ) : (
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
            {items.map((item, i) => (
              <Reveal key={item._id} delay={(i % 6) * 80} className="overflow-hidden rounded-xl border border-white/10">
                {item.mediaType === "video" ? (
                  <video src={item.url} className="w-full" controls />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.url}
                    alt={item.title}
                    className="w-full"
                    loading="lazy"
                    onError={(e) => {
                      (e.currentTarget.closest("[data-reveal]") as HTMLElement | null)?.style.setProperty("display", "none");
                    }}
                  />
                )}
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
