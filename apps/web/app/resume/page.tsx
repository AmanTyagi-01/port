import { settingsService } from "@/services/settings.service";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Resume" };

export default async function ResumePage() {
  const settings = await settingsService.get().catch(() => null);
  const resumeUrl = settings?.resumeUrl;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-5 pt-32 text-center sm:px-8">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em]" style={{ color: "var(--theme-accent)" }}>
        Download Center
      </p>
      <h1 className="mb-6 text-3xl font-bold sm:text-4xl" style={{ fontFamily: "var(--font-heading)" }}>
        Résumé
      </h1>

      {resumeUrl ? (
        <a
          href={resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          download
          className="rounded-lg px-6 py-3 text-sm font-semibold transition-transform hover:scale-[1.03]"
          style={{ background: "var(--theme-accent)", color: "#060807" }}
        >
          Download PDF
        </a>
      ) : (
        <p className="max-w-md text-sm text-neutral-500">
          No résumé file has been uploaded yet. Once a PDF is attached via Settings (admin), it will appear here
          for download, with an ATS-friendly version available alongside the formatted one.
        </p>
      )}
    </div>
  );
}
