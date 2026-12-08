"use client";

import { useState } from "react";
import { AnimatedHeadline } from "@/components/AnimatedHeadline";
import { Reveal } from "@/components/Reveal";
import type { Profile } from "@/data/profile";

interface ContactCardProps {
  profile: Profile;
}

export function ContactCard({ profile }: ContactCardProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 py-16">
      <Reveal>
        <div className="hero-fiery-card relative overflow-hidden rounded-[2rem] border border-white/15 p-7 text-white shadow-2xl sm:p-12">
          <div className="relative grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:items-center">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-white/80">
                Let&apos;s Work Together
              </p>
              <AnimatedHeadline
                as="h2"
                className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl"
                segments={[{ text: "Let's connect and ship your next app." }]}
              />
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/85">
                Based in {profile.location}. Open to discussing React Native
                mobile architecture, cross-platform Android &amp; iOS shipping,
                and Next.js frontend engineering.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-bold text-[#140804] transition-transform hover:-translate-y-0.5"
                >
                  <span>Email {profile.email}</span>
                  <span aria-hidden="true">↗</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/60 bg-black/25 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-black/45 cursor-pointer"
                >
                  <span>{copied ? "Copied Email" : "Copy Email"}</span>
                </button>

                <span className="sr-only" aria-live="polite">
                  {copied ? `Copied ${profile.email} to clipboard.` : ""}
                </span>
              </div>
            </div>

            <div className="space-y-3 rounded-2xl border border-white/15 bg-black/45 p-5 backdrop-blur-md">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3 text-sm">
                <span className="text-white/70">Location</span>
                <span className="font-semibold text-white">
                  {profile.location}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3 text-sm">
                <span className="text-white/70">Phone</span>
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                  className="font-mono font-semibold text-white hover:text-white/80"
                >
                  {profile.phone}
                </a>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-sm">
                <span className="text-white/70">Profiles</span>
                <div className="flex flex-wrap gap-2">
                  {profile.socials.map((social) => (
                    <a
                      key={social.url}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-9 items-center gap-1 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-semibold text-white transition-colors hover:bg-white hover:text-[#140804]"
                    >
                      <span>{social.label}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
