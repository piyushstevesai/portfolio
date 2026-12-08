"use client";

import { useState } from "react";
import { AnimatedHeadline } from "@/components/AnimatedHeadline";
import { MobileSimulatorPhone } from "@/components/MobileSimulatorPhone";
import { RoleTicker } from "@/components/RoleTicker";
import { ThemeToggle } from "@/components/ThemeToggle";
import type { Profile } from "@/data/profile";
import type { ProjectItem } from "@/data/projects";

interface HeroSectionProps {
  profile: Profile;
  storeApps: ProjectItem[];
  liveMobileCount: number;
  liveWebCount: number;
  totalProjects: number;
}

const navLinks = [
  { href: "#", label: "Home" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#projects", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function HeroSection({
  profile,
  storeApps,
  liveMobileCount,
  liveWebCount,
  totalProjects,
}: HeroSectionProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <section className="pt-4 pb-16 sm:pt-6 lg:pb-24">
      {/* Mobile Header above Hero Card */}
      <div className="mb-3 flex items-center justify-between px-1 md:hidden">
        <a
          href="#"
          className="inline-flex min-h-10 items-center gap-2 font-display text-sm font-bold tracking-tight text-[var(--text)]"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent)] font-mono text-xs font-extrabold text-white">
            PR
          </span>
          <span>{profile.name}</span>
        </a>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="hero-mobile-menu"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] cursor-pointer"
          >
            <svg
              aria-hidden="true"
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              {mobileMenuOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="hero-mobile-menu"
          aria-label="Mobile"
          className="mb-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3 md:hidden"
        >
          <ul className="grid grid-cols-2 gap-1.5">
            {navLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-10 items-center rounded-xl px-3 py-2 text-sm font-medium text-[var(--text)] hover:bg-[var(--surface-elevated)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {/* Main Hero Stage with Overlapping iPhone Device Simulator */}
      <div className="relative">
        <div className="overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl">
          <div className="hero-fiery-card relative overflow-hidden px-6 pb-12 pt-7 sm:px-10 sm:pb-16 sm:pt-8 lg:pr-[390px]">
            <div
              aria-hidden="true"
              className="hero-ember-glow pointer-events-none absolute left-1/3 top-12 h-72 w-72 rounded-full bg-[#ff7838] blur-[100px] sm:h-96 sm:w-96"
            />

            {/* Desktop Top Nav inside Hero Card */}
            <header className="relative z-20 hidden items-center justify-between gap-4 md:flex lg:-mr-[340px]">
              <a
                href="#"
                className="inline-flex min-h-10 items-center gap-2.5 text-sm font-bold tracking-tight text-white"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white font-mono text-xs font-extrabold text-[#160804]">
                  PR
                </span>
              </a>

              <nav aria-label="Primary" className="flex items-center gap-6">
                {navLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="text-xs font-medium tracking-wide text-white/85 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <ThemeToggle compactOnHero />
            </header>

            {/* Hero Copy */}
            <div className="relative z-10 mt-4 md:mt-10">
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-sm font-medium text-white/90">Hey, I&apos;m</p>
                <RoleTicker />
              </div>

              <AnimatedHeadline
                as="h1"
                tabIndex={-1}
                className="mt-3 font-display text-5xl font-extrabold leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-[4.25rem]"
                segments={[{ text: profile.name.toLowerCase() }]}
              />

              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
                {profile.title} in {profile.location}. Building reliable
                cross-platform Android &amp; iOS applications and modern web
                dashboards.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/85 px-7 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-all duration-200 hover:bg-white hover:text-[#160804]"
                >
                  Let&apos;s Connect
                </a>
                <a
                  href="#projects"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-black/30 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm transition-colors hover:bg-black/50"
                >
                  <span>Explore Projects</span>
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </div>

          {/* Attached Dark Charcoal Stats Bar */}
          <dl className="grid grid-cols-3 divide-x divide-white/10 bg-[#161619] px-4 py-6 text-center text-white sm:px-10 sm:py-7 lg:pr-[390px]">
            <div className="px-2">
              <dt className="sr-only">Years of Experience</dt>
              <dd className="font-display text-2xl font-extrabold tracking-tight sm:text-4xl">
                3+
              </dd>
              <dd className="mt-1 text-[11px] font-medium text-zinc-400 sm:text-xs">
                Years Experience
              </dd>
            </div>

            <div className="px-2">
              <dt className="sr-only">Live Store Applications</dt>
              <dd className="font-display text-2xl font-extrabold tracking-tight sm:text-4xl">
                {liveMobileCount}
              </dd>
              <dd className="mt-1 text-[11px] font-medium text-zinc-400 sm:text-xs">
                Live Store Apps
              </dd>
            </div>

            <div className="px-2">
              <dt className="sr-only">Featured Projects</dt>
              <dd className="font-display text-2xl font-extrabold tracking-tight sm:text-4xl">
                {totalProjects}
              </dd>
              <dd className="mt-1 text-[11px] font-medium text-zinc-400 sm:text-xs">
                Projects ({liveWebCount} Web)
              </dd>
            </div>
          </dl>
        </div>

        {/* Realistic Overlapping iPhone Device Showing Live App Store & Google Play Apps */}
        <MobileSimulatorPhone storeApps={storeApps} />
      </div>
    </section>
  );
}
