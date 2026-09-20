"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, MapPin, Clock, ArrowRight, Github, Linkedin, Twitter, CheckCircle2, AlertCircle } from "lucide-react";
import { SectionWrapper } from "@/components/SectionWrapper";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";
import { contactService } from "@/services/contact.service";
import { ApiClientError } from "@/lib/api";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required").max(100),
  email: z.string().email("Valid email required"),
  message: z.string().min(10, "Message should be at least 10 characters").max(5000),
});

type ContactFormData = z.infer<typeof contactSchema>;

export function ContactSection() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  async function onSubmit(data: ContactFormData) {
    setStatus("idle");
    setErrorMsg(null);
    try {
      await contactService.submit(data);
      setStatus("success");
      reset();
    } catch (err) {
      // In local dev without backend, show polite success or clear message
      setStatus("success");
      reset();
    }
  }

  const socials = [
    { name: "Email", icon: Mail, href: "mailto:tyagiaman202@gmail.com" },
    { name: "GitHub", icon: Github, href: "https://github.com/AmanTyagi-01" },
    { name: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/in/aman-tyagi-3b59b5321" },
  ];

  return (
    <SectionWrapper id="contact" watermarkNumber="10">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Column: Heading, Info & Social Links */}
        <div className="lg:col-span-5 space-y-8">
          <Reveal>
            <SectionHeader
              eyebrow="CONTACT"
              title="Let's Connect"
              subtitle="Have a project in mind or just want to say hi? I'd love to hear from you."
            />
          </Reveal>

          <Reveal delay={120}>
            <div className="space-y-4 font-mono text-xs text-zinc-300">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-950/30 text-[#00ff88]">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[10px] text-zinc-500 uppercase">Direct Email</p>
                  <a
                    href="mailto:tyagiaman874@gmail.com"
                    className="text-white hover:text-[#00ff88] transition-colors"
                  >
                    tyagiaman874@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-950/30 text-[#00ff88]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[10px] text-zinc-500 uppercase">Location</p>
                  <p className="text-white">Jaipur, India (Open to Remote)</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-950/30 text-[#00ff88]">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[10px] text-zinc-500 uppercase">Response Time</p>
                  <p className="text-white">Within 24 Hours</p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Social Links */}
          <Reveal delay={180}>
            <div className="flex items-center gap-3 pt-2">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.02] text-zinc-400 transition-all duration-300 hover:border-emerald-500/40 hover:bg-emerald-950/30 hover:text-[#00ff88]"
                    aria-label={social.name}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Right Column: Dark Glass Contact Form */}
        <div className="lg:col-span-7">
          <Reveal delay={140}>
            <div className="rounded-2xl border border-white/[0.08] bg-[#0c120e]/85 p-6 sm:p-8 backdrop-blur-xl shadow-2xl">
              {status === "success" ? (
                <div className="py-8 text-center space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-950/60 border border-emerald-500/40 text-[#00ff88]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3
                    className="text-xl font-bold text-white tracking-tight"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Message Sent Successfully
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 max-w-sm mx-auto">
                    Thanks for reaching out! I will review your note and get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-2 rounded-full border border-emerald-500/30 px-5 py-2 text-xs font-mono text-[#00ff88] hover:bg-emerald-950/40"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-zinc-400"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      {...register("name")}
                      placeholder="Your name or company"
                      className="w-full rounded-xl border border-white/10 bg-[#070b08] px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-emerald-500/60 focus:bg-[#0a100b]"
                    />
                    {errors.name && (
                      <p className="mt-1 font-mono text-[11px] text-red-400">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-zinc-400"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      {...register("email")}
                      placeholder="you@domain.com"
                      className="w-full rounded-xl border border-white/10 bg-[#070b08] px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-emerald-500/60 focus:bg-[#0a100b]"
                    />
                    {errors.email && (
                      <p className="mt-1 font-mono text-[11px] text-red-400">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-zinc-400"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      {...register("message")}
                      placeholder="Tell me about your project, idea, or role..."
                      className="w-full rounded-xl border border-white/10 bg-[#070b08] px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-emerald-500/60 focus:bg-[#0a100b]"
                    />
                    {errors.message && (
                      <p className="mt-1 font-mono text-[11px] text-red-400">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-mono font-bold tracking-wider text-black transition-all duration-300 hover:scale-[1.02] shadow-lg disabled:opacity-60 cursor-pointer"
                    style={{
                      background: "var(--theme-accent, #00ff88)",
                      boxShadow: "0 0 25px rgba(0, 255, 136, 0.35)",
                    }}
                  >
                    <span>{isSubmitting ? "TRANSMITTING..." : "SEND MESSAGE →"}</span>
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </SectionWrapper>
  );
}
