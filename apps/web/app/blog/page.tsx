import Link from "next/link";
import { blogService } from "@/services/blog.service";
import { Reveal } from "@/components/Reveal";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Blog" };

export default async function BlogPage() {
  const { items } = await blogService.list({ limit: 20 }).catch(() => ({ items: [] }));

  return (
    <div className="px-5 pb-24 pt-32 sm:px-8 sm:pb-32">
      <div className="mx-auto max-w-[900px]">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em]" style={{ color: "var(--theme-accent)" }}>
          Blog
        </p>
        <h1 className="mb-12 text-3xl font-bold sm:text-4xl" style={{ fontFamily: "var(--font-heading)" }}>
          Writing on engineering &amp; product
        </h1>

        {items.length === 0 ? (
          <p className="text-sm text-neutral-500">No posts published yet.</p>
        ) : (
          <div className="space-y-6">
            {items.map((post, i) => (
              <Reveal key={post._id} delay={i * 60}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="block rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-transform hover:-translate-y-1"
                >
                  <div className="mb-2 flex flex-wrap items-center gap-3 font-mono text-xs text-neutral-500">
                    <span>{post.readTimeMinutes} min read</span>
                    <span>·</span>
                    <span>{post.views} views</span>
                  </div>
                  <h2 className="mb-2 text-xl font-bold" style={{ fontFamily: "var(--font-heading)" }}>
                    {post.title}
                  </h2>
                  <p className="text-sm text-neutral-400">{post.excerpt}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
