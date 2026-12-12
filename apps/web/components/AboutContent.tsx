import { Reveal } from "./Reveal";

export function AboutContent() {
  return (
    <section id="about" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em]" style={{ color: "var(--theme-accent)" }}>
            01 — Origin
          </p>
          <h1 className="mb-12 text-3xl font-bold sm:text-4xl" style={{ fontFamily: "var(--font-heading)" }}>
            The problem I kept running into
          </h1>
        </Reveal>
        <div className="grid gap-8 md:grid-cols-3">
          <Reveal delay={80} className="space-y-4 text-sm leading-relaxed text-neutral-400 sm:text-base md:col-span-2">
            <p>
              Most student projects stop at &quot;it works on my machine.&quot; I kept hitting the gap between a
              working prototype and something you&apos;d actually trust in production — proper auth, real data
              modeling, deployment that doesn&apos;t break the moment someone else opens it.
            </p>
            <p>
              So I started building things the way production teams do: strict layered architecture, typed
              contracts between frontend and backend, migrations instead of manual schema edits, CI that
              actually catches regressions. NEXUS AI — a full-stack productivity platform with JWT auth,
              role-based access, and a complete deployment pipeline — came out of that shift.
            </p>
            <p>
              I care about the parts that don&apos;t show up in a demo: ownership checks that return 404
              instead of leaking that a resource exists, typed schemas that map cleanly to a React frontend,
              a test suite that runs before code ships. That&apos;s the engineering mindset I bring to every
              build.
            </p>
          </Reveal>
          <Reveal delay={180} className="space-y-4">
            {[
              { label: "Focus", value: "Full-Stack + AI Systems" },
              { label: "Stack", value: "React · Next.js · Express · MongoDB" },
              { label: "Status", value: "Engineering Student" },
              { label: "Mode", value: "Building in public" },
            ].map((f) => (
              <div key={f.label} className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <p className="mb-1 font-mono text-[11px] uppercase tracking-wide" style={{ color: "var(--theme-accent)" }}>
                  {f.label}
                </p>
                <p className="text-sm font-medium text-neutral-200">{f.value}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
