"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { AnimatedHeadline } from "@/components/AnimatedHeadline";
import { Reveal } from "@/components/Reveal";
import type { ProjectItem } from "@/data/projects";
import { isPrivateFastGuardRepo, isTodo } from "@/lib/helpers";

type FilterCategory = "All" | "Mobile App" | "Web App";
type ViewMode = "deck" | "grid";

interface ProjectsSectionProps {
  items: ProjectItem[];
}

function PlatformBadges({ project }: { project: ProjectItem }) {
  const hasAndroid = !isTodo(project.links.android);
  const hasIos = !isTodo(project.links.ios);
  const hasWeb = !isTodo(project.links.web);

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--text-muted)]">
        {project.category}
      </span>
      {hasAndroid && (
        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent)]">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--live)]" />
          Android
        </span>
      )}
      {hasIos && (
        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent)]">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--live)]" />
          iOS
        </span>
      )}
      {hasWeb && (
        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent)]">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--live)]" />
          Live Web
        </span>
      )}
    </div>
  );
}

function DomainVisual({ project }: { project: ProjectItem }) {
  switch (project.id) {
    case "security-guard-bank":
      return (
        <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg)] shadow-md">
          <span className="absolute h-16 w-16 rounded-full border border-[var(--accent)]/40 animate-ping" />
          <svg
            className="relative h-9 w-9 text-[var(--accent)]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path d="M12 2l7 3v6c0 5-3.5 9.5-7 11-3.5-1.5-7-6-7-11V5l7-3z" />
            <path d="M9.5 12l1.8 1.8 3.7-3.8" />
          </svg>
        </div>
      );
    case "agnicar-rentals":
    case "iraq-cranes":
      return (
        <div className="relative flex h-24 w-28 shrink-0 flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-3 shadow-md">
          <div className="flex items-center justify-between">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
            <span className="mx-1.5 h-[2px] flex-1 border-b border-dashed border-[var(--accent)]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--live)]" />
          </div>
          <div className="space-y-1">
            <div className="h-1.5 w-14 rounded-full bg-[var(--accent)]/75" />
            <div className="h-1.5 w-20 rounded-full bg-[var(--surface-elevated)]" />
          </div>
          <span className="font-mono text-[10px] text-[var(--text-muted)]">
            GPS · Dispatch
          </span>
        </div>
      );
    case "admin-nextjs":
      return (
        <div className="relative flex h-24 w-28 shrink-0 flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-3 shadow-md">
          <div className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-secondary)]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--border)]" />
          </div>
          <div className="flex h-10 items-end gap-1.5 pt-1">
            <span className="h-4 w-2.5 rounded-t bg-[var(--accent)]/40" />
            <span className="h-7 w-2.5 rounded-t bg-[var(--accent)]/70" />
            <span className="h-9 w-2.5 rounded-t bg-[var(--accent)]" />
            <span className="h-6 w-2.5 rounded-t bg-[var(--accent-secondary)]" />
            <span className="h-10 w-2.5 rounded-t bg-[var(--accent)]" />
          </div>
        </div>
      );
    default:
      return (
        <div className="relative flex h-24 w-20 shrink-0 flex-col justify-between rounded-2xl border-2 border-[var(--border)] bg-[var(--bg)] p-2 shadow-md">
          <div className="mx-auto h-1 w-6 rounded-full bg-[var(--border)]" />
          <div className="space-y-1.5">
            <div className="h-2 w-full rounded bg-[var(--accent)]/75" />
            <div className="h-4 w-full rounded bg-[var(--surface-elevated)]" />
            <div className="h-4 w-full rounded bg-[var(--surface-elevated)]" />
          </div>
          <div className="mx-auto h-1 w-4 rounded-full bg-[var(--border)]" />
        </div>
      );
  }
}

function ProjectPreview({
  project,
  index,
}: {
  project: ProjectItem;
  index: number;
}) {
  if (!isTodo(project.screenshot)) {
    return (
      <div className="relative h-48 w-full overflow-hidden border-b border-[var(--border)] bg-[var(--surface-elevated)]">
        <Image
          src={project.screenshot}
          alt={`${project.name} application preview`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div
      className="relative flex h-40 w-full items-center justify-between gap-4 overflow-hidden border-b border-[var(--border)] bg-gradient-to-br from-[#1f120d] via-[var(--surface-elevated)] to-[var(--surface)] px-6 py-5"
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-[var(--accent)] opacity-20 blur-2xl" />

      <div className="relative z-10 flex max-w-[64%] flex-col gap-1.5">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--accent)]">
          0{index + 1} · {project.category === "Web App" ? "Next.js" : "React Native"}
        </span>
        <p className="font-display text-base font-bold leading-snug text-[var(--text)]">
          {project.subtitle}
        </p>
        <p className="font-mono text-xs text-[var(--text-muted)]">
          {project.techStack.slice(0, 3).join(" · ")}
        </p>
      </div>

      <div className="relative z-10 hidden sm:block">
        <DomainVisual project={project} />
      </div>
    </div>
  );
}

function ProjectActionLinks({ project }: { project: ProjectItem }) {
  const links: { label: string; href: string; ariaLabel: string }[] = [];

  if (!isTodo(project.links.android)) {
    links.push({
      label: "Google Play",
      href: project.links.android!,
      ariaLabel: `Open ${project.name} on Google Play`,
    });
  }
  if (!isTodo(project.links.ios)) {
    links.push({
      label: "App Store",
      href: project.links.ios!,
      ariaLabel: `Open ${project.name} on Apple App Store`,
    });
  }
  if (!isTodo(project.links.web)) {
    links.push({
      label: "Live Demo",
      href: project.links.web!,
      ariaLabel: `Open ${project.name} live web demo`,
    });
  }
  if (!isTodo(project.links.repo) && !isPrivateFastGuardRepo(project.links.repo)) {
    links.push({
      label: "GitHub",
      href: project.links.repo!,
      ariaLabel: `View ${project.name} repository on GitHub`,
    });
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.ariaLabel}
          className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <span>{link.label}</span>
          <span aria-hidden="true">↗</span>
        </a>
      ))}
      {isPrivateFastGuardRepo(project.links.repo) && (
        <span className="inline-flex min-h-9 items-center rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] px-3 py-1 font-mono text-[11px] text-[var(--text-muted)]">
          Private Repo
        </span>
      )}
    </div>
  );
}

export function ProjectsSection({ items }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<FilterCategory>("All");
  const [viewMode, setViewMode] = useState<ViewMode>("deck");
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoCycle, setAutoCycle] = useState(true);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogTitleId = useId();

  const counts = {
    All: items.length,
    "Mobile App": items.filter((p) => p.category === "Mobile App").length,
    "Web App": items.filter((p) => p.category === "Web App").length,
  };

  const filtered =
    filter === "All" ? items : items.filter((p) => p.category === filter);

  const safeIndex = activeIndex >= filtered.length ? 0 : activeIndex;

  // Auto-cycle cards smoothly in Motion Deck mode (pauses on reduced motion or user toggle)
  useEffect(() => {
    if (viewMode !== "deck" || !autoCycle || filtered.length <= 1) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [viewMode, autoCycle, filtered.length]);

  // Native <dialog> close + Safari closedby fallback
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      setActiveProject(null);
    };
    dialog.addEventListener("close", handleClose);

    if ("closedBy" in HTMLDialogElement.prototype) {
      return () => dialog.removeEventListener("close", handleClose);
    }

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  function openCaseStudy(project: ProjectItem) {
    setActiveProject(project);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }

  function closeCaseStudy() {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
  }

  function handleFilterChange(tab: FilterCategory) {
    setFilter(tab);
    setActiveIndex(0);
  }

  function stepDeck(delta: number) {
    setActiveIndex((prev) => (prev + delta + filtered.length) % filtered.length);
  }

  const tabs: FilterCategory[] = ["All", "Mobile App", "Web App"];

  return (
    <section id="projects" className="scroll-mt-24 py-16">
      <div className="mb-10 flex flex-col gap-5 border-b border-[var(--border)] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            Selected Work
          </p>
          <AnimatedHeadline
            as="h2"
            underline
            className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl"
            segments={[
              { text: "Featured" },
              { text: "Projects.", accent: true },
            ]}
          />
          <p className="mt-3 max-w-2xl text-sm text-[var(--text-muted)]">
            Production Android, iOS, and Next.js applications — cycle through the
            interactive card deck or switch to full grid view.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Platform Filter */}
          <div
            role="tablist"
            aria-label="Filter projects by platform"
            className="inline-flex rounded-full border border-[var(--border)] bg-[var(--surface)] p-1"
          >
            {tabs.map((tab) => {
              const selected = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleFilterChange(tab)}
                  className={`min-h-9 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    selected
                      ? "bg-[var(--accent)] text-white shadow-sm"
                      : "text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {tab === "All" ? "All" : `${tab}s`} ({counts[tab]})
                </button>
              );
            })}
          </div>

          {/* Deck vs Grid switcher */}
          <div
            role="group"
            aria-label="Project layout mode"
            className="inline-flex rounded-full border border-[var(--border)] bg-[var(--surface)] p-1"
          >
            <button
              type="button"
              onClick={() => setViewMode("deck")}
              aria-pressed={viewMode === "deck"}
              className={`min-h-9 rounded-full px-3 py-1.5 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === "deck"
                  ? "bg-[var(--surface-elevated)] text-[var(--text)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              Deck
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-pressed={viewMode === "grid"}
              className={`min-h-9 rounded-full px-3 py-1.5 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === "grid"
                  ? "bg-[var(--surface-elevated)] text-[var(--text)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              Grid
            </button>
          </div>
        </div>
      </div>

      {/* Mode 1: 3D Fanned Motion Card Deck */}
      {viewMode === "deck" ? (
        <div>
          <div
            className="relative mx-auto flex min-h-[500px] items-center justify-center overflow-hidden py-4 sm:min-h-[510px]"
            style={{ perspective: "1400px" }}
          >
            {filtered.map((project, idx) => {
              const total = filtered.length;
              let offset = idx - safeIndex;
              if (offset > total / 2) offset -= total;
              if (offset < -total / 2) offset += total;

              const abs = Math.abs(offset);
              const isCenter = offset === 0;
              const isVisible = abs <= 2;

              if (!isVisible) return null;

              const translateX = offset * 210;
              const translateY = abs * 16;
              const scale = isCenter ? 1 : abs === 1 ? 0.9 : 0.8;
              const rotateZ = offset * 4.5;
              const opacity = isCenter ? 1 : abs === 1 ? 0.65 : 0.3;
              const zIndex = 30 - abs * 10;

              return (
                <article
                  key={project.id}
                  onClick={() => {
                    if (!isCenter) setActiveIndex(idx);
                  }}
                  onPointerMove={(e) => {
                    if (!isCenter) return;
                    const rect = e.currentTarget.getBoundingClientRect();
                    const px = (e.clientX - rect.left) / rect.width - 0.5;
                    const py = (e.clientY - rect.top) / rect.height - 0.5;
                    setTilt({ rx: -py * 6, ry: px * 6 });
                  }}
                  onPointerLeave={() => {
                    if (isCenter) setTilt({ rx: 0, ry: 0 });
                  }}
                  style={{
                    zIndex,
                    opacity,
                    transform: isCenter
                      ? `translate3d(0px, 0px, 0px) scale(1) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
                      : `translate3d(${translateX}px, ${translateY}px, 0px) scale(${scale}) rotateZ(${rotateZ}deg)`,
                  }}
                  className={`deck-card absolute w-full max-w-[460px] overflow-hidden rounded-3xl border bg-[var(--surface)] shadow-2xl ${
                    isCenter
                      ? "border-[var(--accent)]/60 shadow-[0_25px_70px_-15px_rgba(255,77,28,0.28)]"
                      : "cursor-pointer border-[var(--border)] hover:border-white/25"
                  }`}
                >
                  <ProjectPreview project={project} index={idx} />

                  <div className="p-6">
                    <PlatformBadges project={project} />
                    <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[var(--text)]">
                      {project.name}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--text-muted)]">
                      {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-4">
                      <ProjectActionLinks project={project} />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openCaseStudy(project);
                        }}
                        aria-label={`Inspect details for ${project.name}`}
                        className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-1.5 text-xs font-semibold text-white transition-transform hover:scale-105 cursor-pointer"
                      >
                        <span>Case Study</span>
                        <span aria-hidden="true">→</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Deck Controls */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => stepDeck(-1)}
              aria-label="Previous project card"
              className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
            >
              ←
            </button>

            <div className="flex items-center gap-2">
              {filtered.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  aria-label={`Select project ${p.name}`}
                  aria-current={idx === safeIndex ? "true" : undefined}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    idx === safeIndex
                      ? "w-7 bg-[var(--accent)]"
                      : "w-2.5 bg-[var(--border)] hover:bg-[var(--text-muted)]"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => stepDeck(1)}
              aria-label="Next project card"
              className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
            >
              →
            </button>

            <button
              type="button"
              onClick={() => setAutoCycle((prev) => !prev)}
              className="inline-flex min-h-9 items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1 font-mono text-xs font-medium text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--text)] cursor-pointer"
            >
              {autoCycle ? "Pause Motion" : "Play Motion"}
            </button>
          </div>
        </div>
      ) : (
        /* Mode 2: Full Grid View */
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((project, index) => (
            <Reveal key={project.id} delayMs={index * 60}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--accent)]/60 hover:shadow-xl">
                <ProjectPreview project={project} index={index} />

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <PlatformBadges project={project} />
                    <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                      {project.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                      {project.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 text-sm text-[var(--text-muted)]">
                      {project.highlights.slice(0, 2).map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 space-y-4 border-t border-[var(--border)] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--border)] bg-[var(--surface-elevated)]/70 px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 5 && (
                        <span className="rounded-md border border-[var(--border)] bg-[var(--surface-elevated)]/70 px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                          +{project.techStack.length - 5} more
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <ProjectActionLinks project={project} />
                      <button
                        type="button"
                        onClick={() => openCaseStudy(project)}
                        aria-label={`Inspect details for ${project.name}`}
                        className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent)] transition-transform duration-200 hover:scale-105 cursor-pointer"
                      >
                        <span>Case Study</span>
                        <span aria-hidden="true">→</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      )}

      {/* Native <dialog> case study modal */}
      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby={dialogTitleId}
        className="w-full"
      >
        {activeProject && (
          <div className="flex max-h-[85dvh] flex-col">
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] px-6 py-5">
              <div>
                <PlatformBadges project={activeProject} />
                <h1
                  id={dialogTitleId}
                  className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--text)]"
                >
                  {activeProject.name}
                </h1>
                <p className="mt-0.5 text-sm text-[var(--text-muted)]">
                  {activeProject.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={closeCaseStudy}
                autoFocus
                aria-label={`Close ${activeProject.name} details`}
                className="inline-flex min-h-10 min-w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
              >
                <svg
                  aria-hidden="true"
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-5 overflow-y-auto px-6 py-5">
              <p className="text-sm leading-relaxed text-[var(--text)]">
                {activeProject.description}
              </p>

              <div>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                  Key Contributions
                </h2>
                <ul className="mt-2.5 space-y-2 text-sm text-[var(--text-muted)]">
                  {activeProject.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                  Verified Tech Stack
                </h2>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {activeProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--text)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {activeProject.sourceNote && (
                <p className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-xs text-[var(--text-muted)]">
                  <strong className="font-semibold text-[var(--text)]">
                    Source note:
                  </strong>{" "}
                  {activeProject.sourceNote}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] px-6 py-4">
              <ProjectActionLinks project={activeProject} />
              <form method="dialog">
                <button
                  type="submit"
                  className="min-h-10 rounded-full bg-[var(--surface-elevated)] px-5 py-2 text-sm font-semibold text-[var(--text)] transition-colors hover:bg-[var(--border)] cursor-pointer"
                >
                  Close
                </button>
              </form>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
