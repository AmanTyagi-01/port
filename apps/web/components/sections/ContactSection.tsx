"use client";

import React from "react";
import { Mail, MapPin, Clock, Github, Linkedin } from "lucide-react";
import { SectionWrapper } from "@/components/SectionWrapper";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";

export function ContactSection() {
  const socials = [
    { name: "Email", icon: Mail, href: "mailto:tyagiaman202@gmail.com" },
    { name: "GitHub", icon: Github, href: "https://github.com/AmanTyagi-01" },
    { name: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/in/aman-tyagi-3b59b5321" },
  ];

  return (
    <SectionWrapper id="contact" watermarkNumber="10">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-12 space-y-8">
          <Reveal>
            <SectionHeader
              eyebrow="CONTACT"
              title="Let's Connect"
              subtitle="Have a project in mind or just want to say hi? Reach me directly on mail, GitHub or LinkedIn."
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
                  <a href="mailto:tyagiaman202@gmail.com" className="text-white hover:text-[#00ff88] transition-colors">
                    tyagiaman202@gmail.com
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
      </div>
    </SectionWrapper>
  );
}
