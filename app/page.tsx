import { AnimatedHeadline } from "@/components/AnimatedHeadline";
import { ContactCard } from "@/components/ContactCard";
import { HeroSection } from "@/components/HeroSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { Reveal } from "@/components/Reveal";
import { SkillsSection } from "@/components/SkillsSection";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { isTodo } from "@/lib/helpers";

const capabilities = [
  {
    title: "Cross-Platform Mobile",
    description:
      "Production Android and iOS apps built with React Native, Expo, Android Studio, and Xcode.",
    icon: "mobile",
  },
  {
    title: "Real-Time GPS & Chat",
    description:
      "Live vehicle and guard tracking, Google Maps routing, and multi-party real-time messaging.",
    icon: "map",
  },
  {
    title: "Video Calling & Push Alerts",
    description:
      "In-app video communication and push notification pipelines with FCM, OneSignal, and Notifee.",
    icon: "video",
  },
  {
    title: "Offline-First Architecture",
    description:
      "Resilient state and local persistence using Redux Toolkit, Zustand, Context API, and MMKV.",
    icon: "offline",
  },
  {
    title: "React.js & Next.js Web",
    description:
      "Responsive admin dashboards, data visualizations, and modern web experiences in TypeScript.",
    icon: "web",
  },
  {
    title: "Store Releases & Testing",
    description:
      "Google Play Console and App Store Connect shipping backed by Jest and Testing Library.",
    icon: "release",
  },
] as const;

function CapabilityIcon({ name }: { name: (typeof capabilities)[number]["icon"] }) {
  switch (name) {
    case "mobile":
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <rect x="6" y="2" width="12" height="20" rx="2.5" />
          <path d="M10 18h4" />
        </svg>
      );
    case "map":
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10z" />
          <circle cx="12" cy="11" r="2.2" />
        </svg>
      );
    case "video":
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <rect x="3" y="6" width="13" height="12" rx="2" />
          <path d="M16 10l5-3v10l-5-3z" />
        </svg>
      );
    case "offline":
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M4 7h16M4 12h16M4 17h10" />
          <circle cx="18" cy="17" r="2.5" />
        </svg>
      );
    case "web":
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <rect x="3" y="4" width="18" height="15" rx="2" />
          <path d="M3 9h18M9 19v-5" />
        </svg>
      );
    case "release":
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
          <path d="M9.5 12l1.8 1.8 3.5-3.6" />
        </svg>
      );
  }
}

export default function Home() {
  const storeApps = projects.filter(
    (p) => !isTodo(p.links.android) || !isTodo(p.links.ios)
  );
  const liveMobileCount = storeApps.length;
  const liveWebCount = projects.filter((p) => !isTodo(p.links.web)).length;

  return (
    <div className="relative min-h-screen flex flex-col">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Top Scroll Progress Line */}
      <div
        aria-hidden="true"
        className="scroll-progress fixed left-0 right-0 top-0 z-50 h-[2px] bg-gradient-to-r from-[var(--accent)] to-[var(--accent-secondary)]"
      />

      <main
        id="main-content"
        className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6"
      >
        {/* Dribbble-style Fiery Dark Hero + Attached Stats Bar + Overlapping Project Phone */}
        <HeroSection
          profile={profile}
          storeApps={storeApps}
          liveMobileCount={liveMobileCount}
          liveWebCount={liveWebCount}
          totalProjects={projects.length}
        />

        {/* Minimal 6-Card Capabilities Bento Grid (matches Dribbble shot) */}
        <section id="capabilities" className="scroll-mt-24 py-14">
          <div className="mb-10 text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              What I Build
            </p>
            <AnimatedHeadline
              as="h2"
              className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl"
              segments={[
                { text: "Core" },
                { text: "Capabilities.", accent: true },
              ]}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((cap, idx) => (
              <Reveal key={cap.title} delayMs={idx * 65}>
                <div className="bento-card flex h-full flex-col items-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-6 py-8 text-center">
                  <div
                    aria-hidden="true"
                    className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text)]"
                  >
                    <CapabilityIcon name={cap.icon} />
                  </div>
                  <h3 className="font-display text-base font-bold text-[var(--text)]">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                    {cap.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Interactive Motion Card Deck + Grid Projects */}
        <ProjectsSection items={projects} />

        {/* Experience Timeline Section (Education omitted) */}
        <section id="experience" className="scroll-mt-24 py-16">
          <div className="mb-10 border-b border-[var(--border)] pb-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              Career Journey
            </p>
            <AnimatedHeadline
              as="h2"
              underline
              className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl"
              segments={[
                { text: "Work" },
                { text: "Experience.", accent: true },
              ]}
            />
            <p className="mt-3 max-w-2xl text-sm text-[var(--text-muted)]">
              Shipping production mobile applications and frontend systems
              across cross-functional engineering teams.
            </p>
          </div>

          <div className="relative space-y-6 before:absolute before:bottom-4 before:left-4 before:top-4 before:hidden before:w-[2px] before:bg-gradient-to-b before:from-[var(--accent)] before:to-[var(--border)] sm:pl-10 sm:before:block">
            {experience.map((job, idx) => (
              <Reveal key={job.id} delayMs={idx * 85}>
                <article className="bento-card group relative rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[33px] top-9 hidden h-4 w-4 rounded-full border-2 border-[var(--bg)] sm:block ${
                      job.isCurrent
                        ? "bg-[var(--accent)] shadow-[0_0_0_4px_var(--accent-soft)]"
                        : "bg-[var(--text-muted)]"
                    }`}
                  />

                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-display text-xl font-bold text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                          {job.role}
                        </h3>
                        {job.isCurrent && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-3 py-0.5 font-mono text-xs font-semibold text-[var(--accent)]">
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 rounded-full bg-[var(--live)] animate-pulse"
                            />
                            Current
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-base font-semibold text-[var(--accent)]">
                        {job.company}
                      </p>
                    </div>
                    <p className="w-fit rounded-full border border-[var(--border)] bg-[var(--bg)] px-3.5 py-1 font-mono text-xs font-medium text-[var(--text-muted)]">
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

                  <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-4">
                    {job.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[var(--border)] bg-[var(--surface-elevated)]/70 px-2.5 py-1 font-mono text-xs text-[var(--text-muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Skills Section */}
        <SkillsSection groups={skillGroups} />

        {/* Contact Section */}
        <ContactCard profile={profile} />
      </main>

      <footer className="border-t border-[var(--border)] bg-[var(--surface)]/70">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-[var(--text-muted)] sm:flex-row sm:px-6">
          <p className="font-mono">
            {profile.name} · {profile.location}
          </p>
          <a
            href="#"
            className="inline-flex min-h-9 items-center gap-1 font-semibold text-[var(--text)] transition-colors hover:text-[var(--accent)]"
          >
            <span>Back to top</span>
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </footer>
    </div>
  );
}
