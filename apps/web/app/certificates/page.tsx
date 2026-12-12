import { certificatesService } from "@/services/certificates.service";
import { Reveal } from "@/components/Reveal";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Certificates" };

export default async function CertificatesPage() {
  const certificates = await certificatesService.list().catch(() => []);

  return (
    <div className="px-5 pb-24 pt-32 sm:px-8 sm:pb-32">
      <div className="mx-auto max-w-[1400px]">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em]" style={{ color: "var(--theme-accent)" }}>
          Certificates
        </p>
        <h1 className="mb-12 text-3xl font-bold sm:text-4xl" style={{ fontFamily: "var(--font-heading)" }}>
          Credentials &amp; coursework
        </h1>

        {certificates.length === 0 ? (
          <p className="text-sm text-neutral-500">No certificates published yet.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((c, i) => (
              <Reveal
                key={c._id}
                delay={(i % 6) * 80}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-transform hover:-translate-y-1"
              >
                <h3 className="mb-1 text-lg font-bold" style={{ fontFamily: "var(--font-heading)" }}>
                  {c.title}
                </h3>
                <p className="mb-3 text-sm text-neutral-400">{c.organization}</p>
                <p className="mb-4 font-mono text-xs text-neutral-600">
                  {new Date(c.issueDate).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
                </p>
                {c.skills.length > 0 && (
                  <div className="mb-4 flex flex-wrap gap-2">
                    {c.skills.map((s) => (
                      <span key={s} className="rounded-md bg-white/[0.06] px-2 py-0.5 text-[11px] font-mono text-neutral-400">
                        {s}
                      </span>
                    ))}
                  </div>
                )}
                {c.verificationUrl && (
                  <a href={c.verificationUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-medium" style={{ color: "var(--theme-accent)" }}>
                    Verify →
                  </a>
                )}
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
