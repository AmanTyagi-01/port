import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="mb-4 font-mono text-7xl font-bold tracking-tighter sm:text-9xl" style={{ color: "var(--theme-accent)", fontFamily: "var(--font-heading)" }}>
        404
      </p>
      <p className="mb-2 font-mono text-sm text-neutral-500">$ cd /this-page</p>
      <p className="mb-8 font-mono text-sm text-[#8FD8B8]">bash: cd: /this-page: No such file or directory</p>
      <Link
        href="/"
        className="rounded-lg px-6 py-3 text-sm font-semibold transition-transform hover:scale-[1.03]"
        style={{ background: "var(--theme-accent)", color: "#060807" }}
      >
        Return Home
      </Link>
    </div>
  );
}
