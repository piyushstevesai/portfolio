"use client";

import { useState } from "react";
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
      <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-10">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              Get in Touch
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              Let&apos;s build reliable mobile &amp; web products.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-muted)]">
              Based in {profile.location}. Open to discussions around React
              Native mobile architecture, cross-platform delivery, and React.js
              / Next.js frontend engineering.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] transition-opacity hover:opacity-90"
              >
                <span>Email {profile.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm font-medium text-[var(--text)] transition-colors hover:bg-[var(--surface-elevated)] cursor-pointer"
              >
                <span>{copied ? "Copied Email" : "Copy Email"}</span>
              </button>

              <span className="sr-only" aria-live="polite">
                {copied ? `Copied ${profile.email} to clipboard.` : ""}
              </span>
            </div>
          </div>

          <div className="space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-5">
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border)] pb-3 text-sm">
              <span className="text-[var(--text-muted)]">Location</span>
              <span className="font-medium text-[var(--text)]">
                {profile.location}
              </span>
            </div>
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border)] pb-3 text-sm">
              <span className="text-[var(--text-muted)]">Phone</span>
              <a
                href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                className="font-mono font-medium text-[var(--text)] hover:text-[var(--accent)]"
              >
                {profile.phone}
              </a>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-sm">
              <span className="text-[var(--text-muted)]">Profiles</span>
              <div className="flex flex-wrap gap-2">
                {profile.socials.map((social) => (
                  <a
                    key={social.url}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-9 items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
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
    </section>
  );
}

