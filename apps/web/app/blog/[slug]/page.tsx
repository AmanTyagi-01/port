import { notFound } from "next/navigation";
import { cache } from "react";
import Link from "next/link";
import { blogService } from "@/services/blog.service";
import { ApiClientError } from "@/lib/api";
import { Reveal } from "@/components/Reveal";
import type { Metadata } from "next";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

/**
 * Wrapped in React's cache() so that generateMetadata() and the page
 * component below — which both need this post — only trigger one
 * actual network call per request. Without this, GET /blog/slug/:slug
 * (which increments the post's view count as a side effect on the
 * backend) would fire twice per visit and double-count every view.
 */
const getPost = cache(async (slug: string) => {
  try {
    return await blogService.getBySlug(slug);
  } catch (err) {
    if (err instanceof ApiClientError && err.status === 404) return null;
    throw err;
  }
});

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Post not found" };
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) notFound();

  return (
    <article className="px-5 pb-24 pt-32 sm:px-8 sm:pb-32">
      <div className="mx-auto max-w-[760px]">
        <Reveal>
          <Link href="/blog" className="mb-6 inline-block text-sm text-neutral-500 hover:text-neutral-300">
            ← All posts
          </Link>
          <div className="mb-3 flex flex-wrap gap-2">
            {post.tags.map((t) => (
              <span key={t} className="rounded-md bg-white/[0.06] px-2 py-0.5 text-[11px] font-mono text-neutral-400">
                {t}
              </span>
            ))}
          </div>
          <h1 className="mb-3 text-3xl font-bold sm:text-4xl" style={{ fontFamily: "var(--font-heading)" }}>
            {post.title}
          </h1>
          <p className="mb-10 font-mono text-xs text-neutral-500">
            {post.readTimeMinutes} min read · {post.views} views
          </p>
          <div className="whitespace-pre-line text-sm leading-relaxed text-neutral-300 sm:text-base">{post.content}</div>
        </Reveal>
      </div>
    </article>
  );
}
