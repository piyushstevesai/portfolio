import Image from "next/image";
import { ContactCard } from "@/components/ContactCard";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ThemeToggle } from "@/components/ThemeToggle";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { isTodo } from "@/lib/helpers";

export default function Home() {
  const liveMobileCount = projects.filter(
    (p) => !isTodo(p.links.android) || !isTodo(p.links.ios)
  ).length;
  const liveWebCount = projects.filter((p) => !isTodo(p.links.web)).length;
  const hasAvatar = !isTodo(profile.avatarUrl);
  const hasTagline = !isTodo(profile.tagline);

  return (
    <div className="min-h-screen flex flex-col">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Sticky Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a
            href="#"
            className="inline-flex min-h-10 items-center gap-2.5 font-semibold tracking-tight text-[var(--text)]"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent)] font-mono text-xs font-bold text-[var(--accent-contrast)]">
              PR
            </span>
            <span>{profile.name}</span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {[
              { href: "#projects", label: "Projects" },
              { href: "#experience", label: "Experience" },
              { href: "#skills", label: "Skills" },
              { href: "#contact", label: "Contact" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-10 items-center rounded-lg px-3 py-2 text-sm font-medium text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-elevated)] hover:text-[var(--text)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href={`mailto:${profile.email}`}
              className="hidden min-h-10 items-center rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-contrast)] transition-opacity hover:opacity-90 sm:inline-flex"
            >
              Email Me
            </a>
          </div>
        </div>
      </header>

      <main id="main-content" className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6">
        {/* Hero Section */}
        <section className="relative py-14 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[1.35fr_0.9fr] lg:items-center">
            <div>
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-muted)]">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[var(--accent)]"
                />
                <span>{profile.location}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-[var(--text)]">
                  3+ Years Experience
                </span>
              </div>

              <h1
                tabIndex={-1}
                className="mt-5 text-4xl font-bold tracking-tight text-[var(--text)] sm:text-5xl"
              >
                {profile.name}
              </h1>

              <p className="mt-3 font-mono text-sm font-semibold tracking-wide text-[var(--accent)] sm:text-base">
                {profile.title}
              </p>

              {hasTagline && (
                <p className="mt-3 text-lg font-medium text-[var(--text)]">
                  {profile.tagline}
                </p>
              )}

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-muted)]">
                {profile.summary}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] transition-opacity hover:opacity-90"
                >
                  <span>Explore Shipped Apps</span>
                  <span aria-hidden="true">↓</span>
                </a>
                <a
                  href="#contact"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text)] transition-colors hover:bg-[var(--surface-elevated)]"
                >
                  Contact Details
                </a>
                {profile.socials.slice(0, 2).map((social) => (
                  <a
                    key={social.url}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm font-medium text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text)]"
                  >
                    <span>{social.label}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Engineering Snapshot Card */}
            <aside className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm">
              <div className="flex items-center gap-4 border-b border-[var(--border)] pb-5">
                {hasAvatar ? (
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-[var(--border)]">
                    <Image
                      src={profile.avatarUrl}
                      alt={`${profile.name} portrait`}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div
                    aria-hidden="true"
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-soft)] font-mono text-lg font-bold text-[var(--accent)]"
                  >
                    PR
                  </div>
                )}
                <div>
                  <p className="text-sm font-bold text-[var(--text)]">
                    {profile.name}
                  </p>
                  <p className="font-mono text-xs text-[var(--text-muted)]">
                    Steves AI Lab Pvt Ltd · Current
                  </p>
                </div>
              </div>

              <dl className="mt-5 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-3.5">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Store Releases
                  </dt>
                  <dd className="mt-1 text-2xl font-bold text-[var(--text)]">
                    {liveMobileCount} Apps
                  </dd>
                  <dd className="text-xs text-[var(--text-muted)]">
                    Play Store &amp; App Store
                  </dd>
                </div>

                <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-3.5">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Live Web Demo
                  </dt>
                  <dd className="mt-1 text-2xl font-bold text-[var(--text)]">
                    {liveWebCount} App
                  </dd>
                  <dd className="text-xs text-[var(--text-muted)]">
                    Next.js on Vercel
                  </dd>
                </div>

                <div className="col-span-2 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-3.5">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Core Focus
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[var(--text)]">
                    Cross-platform Android &amp; iOS apps, offline-first state,
                    real-time GPS, chat, video calling &amp; Next.js UIs
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        {/* Projects Section */}
        <ProjectsSection items={projects} />

        {/* Experience & Education Section */}
        <section id="experience" className="scroll-mt-24 py-16">
          <div className="mb-8">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              Career &amp; Education
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
              Work Experience
            </h2>
          </div>

          <div className="space-y-6">
            {experience.map((job) => (
              <article
                key={job.id}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-xl font-bold text-[var(--text)]">
                        {job.role}
                      </h3>
                      {job.isCurrent && (
                        <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-xs font-semibold text-[var(--accent)]">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-base font-semibold text-[var(--accent)]">
                      {job.company}
                    </p>
                  </div>
                  <p className="font-mono text-xs font-medium text-[var(--text-muted)] sm:text-sm">
                    {job.period}
                  </p>
                </div>

                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                  {job.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-4">
                  {job.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-[var(--surface-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--text-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}

            {/* Education */}
            <div className="grid gap-6 pt-2">
              {profile.education.map((edu) => (
                <article
                  key={edu.degree}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                        Education
                      </p>
                      <h3 className="mt-1 text-lg font-bold text-[var(--text)]">
                        {edu.degree}
                      </h3>
                      <p className="mt-0.5 text-sm text-[var(--text-muted)]">
                        {edu.institution}
                      </p>
                    </div>
                    <div className="sm:text-right">
                      <p className="font-mono text-xs font-medium text-[var(--text-muted)]">
                        {edu.period}
                      </p>
                      <p className="mt-1 inline-block rounded-md bg-[var(--surface-elevated)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--text)]">
                        {edu.grade}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <SkillsSection groups={skillGroups} />

        {/* Contact Section */}
        <ContactCard profile={profile} />
      </main>

      <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-[var(--text-muted)] sm:flex-row sm:px-6">
          <p>
            {profile.name} · {profile.location}
          </p>
          <a
            href="#"
            className="inline-flex min-h-9 items-center font-medium text-[var(--text)] hover:text-[var(--accent)]"
          >
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
