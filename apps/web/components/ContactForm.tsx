"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { contactService } from "@/services/contact.service";
import { ApiClientError } from "@/lib/api";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name").max(100),
  email: z.string().email("Please enter a valid email"),
  subject: z.string().max(200).optional(),
  message: z.string().min(10, "Message should be at least 10 characters").max(5000),
});

type ContactFormData = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({ resolver: zodResolver(contactSchema) });

  async function onSubmit(data: ContactFormData) {
    setStatus("idle");
    setErrorMessage(null);
    try {
      await contactService.submit(data);
      setStatus("success");
      reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof ApiClientError
          ? err.message
          : "Something went wrong sending your message. Please try again or email me directly."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center">
        <p className="mb-2 text-lg font-bold" style={{ fontFamily: "var(--font-heading)" }}>
          Message sent.
        </p>
        <p className="text-sm text-zinc-400">Thanks for reaching out — I&apos;ll get back to you soon.</p>
        <button onClick={() => setStatus("idle")} className="mt-4 text-sm font-medium" style={{ color: "var(--theme-accent)" }}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div>
        <label htmlFor="name" className="mb-1.5 block text-xs font-mono uppercase tracking-wide text-zinc-500">
          Name
        </label>
        <input
          id="name"
          {...register("name")}
          className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-zinc-200 outline-none focus:border-[var(--theme-accent)]"
        />
        {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>}
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-xs font-mono uppercase tracking-wide text-zinc-500">
          Email
        </label>
        <input
          id="email"
          type="email"
          {...register("email")}
          className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-zinc-200 outline-none focus:border-[var(--theme-accent)]"
        />
        {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
      </div>

      <div>
        <label htmlFor="subject" className="mb-1.5 block text-xs font-mono uppercase tracking-wide text-zinc-500">
          Subject <span className="text-zinc-600">(optional)</span>
        </label>
        <input
          id="subject"
          {...register("subject")}
          className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-zinc-200 outline-none focus:border-[var(--theme-accent)]"
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-xs font-mono uppercase tracking-wide text-zinc-500">
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          {...register("message")}
          className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-zinc-200 outline-none focus:border-[var(--theme-accent)]"
        />
        {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>}
      </div>

      {status === "error" && errorMessage && (
        <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm text-red-400">{errorMessage}</p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg px-5 py-3 text-sm font-semibold transition-transform hover:scale-[1.01] disabled:opacity-60"
        style={{ background: "var(--theme-accent)", color: "#050505" }}
      >
        {isSubmitting ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
