import { ContactForm } from "@/components/ContactForm";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="px-5 pb-24 pt-32 sm:px-8 sm:pb-32">
      <div className="mx-auto max-w-[640px]">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em]" style={{ color: "var(--theme-accent)" }}>
          Contact
        </p>
        <h1 className="mb-4 text-3xl font-bold sm:text-4xl" style={{ fontFamily: "var(--font-heading)" }}>
          Have something worth building?
        </h1>
        <p className="mb-10 text-sm text-neutral-400 sm:text-base">
          Open to internships, collaborations, and conversations about interesting problems.
        </p>
        <ContactForm />
      </div>
    </div>
  );
}
