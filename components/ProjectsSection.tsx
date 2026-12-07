"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import type { ProjectItem } from "@/data/projects";
import { isPrivateFastGuardRepo, isTodo } from "@/lib/helpers";

type FilterCategory = "All" | "Mobile App" | "Web App";

interface ProjectsSectionProps {
  items: ProjectItem[];
}

function PlatformBadges({ project }: { project: ProjectItem }) {
  const hasAndroid = !isTodo(project.links.android);
  const hasIos = !isTodo(project.links.ios);
  const hasWeb = !isTodo(project.links.web);

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] px-2 py-0.5 font-mono text-xs font-medium text-[var(--text-muted)]">
        {project.category}
      </span>
      {hasAndroid && (
        <span className="rounded-md bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-xs font-medium text-[var(--accent)]">
          Android Live
        </span>
      )}
      {hasIos && (
        <span className="rounded-md bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-xs font-medium text-[var(--accent)]">
          iOS Live
        </span>
      )}
      {hasWeb && (
        <span className="rounded-md bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-xs font-medium text-[var(--accent)]">
          Web Live
        </span>
      )}
    </div>
  );
}

function ProjectPreview({ project }: { project: ProjectItem }) {
  if (!isTodo(project.screenshot)) {
    return (
      <div className="relative h-44 w-full overflow-hidden border-b border-[var(--border)] bg-[var(--surface-elevated)]">
        <Image
          src={project.screenshot}
          alt={`${project.name} application preview`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
    );
  }

  const isWeb = project.category === "Web App";

  return (
    <div
      className="relative flex h-44 w-full items-center justify-between overflow-hidden border-b border-[var(--border)] bg-[var(--surface-elevated)] px-5 py-4"
      aria-hidden="true"
    >
      <div className="bg-grid-pattern absolute inset-0 opacity-60" />
      <div className="relative z-10 flex max-w-[65%] flex-col gap-1.5">
        <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
          {isWeb ? "Next.js App Router" : "React Native Release"}
        </span>
        <p className="text-sm font-semibold leading-snug text-[var(--text)]">
          {project.subtitle}
        </p>
        <p className="font-mono text-xs text-[var(--text-muted)]">
          {project.techStack.slice(0, 3).join(" · ")}
        </p>
      </div>

      {isWeb ? (
        <div className="relative z-10 hidden w-28 shrink-0 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2 shadow-sm sm:block">
          <div className="mb-1.5 flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--border)]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--border)]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--border)]" />
          </div>
          <div className="space-y-1.5">
            <div className="h-2 w-12 rounded bg-[var(--accent)] opacity-70" />
            <div className="grid grid-cols-2 gap-1">
              <div className="h-6 rounded bg-[var(--surface-elevated)]" />
              <div className="h-6 rounded bg-[var(--surface-elevated)]" />
            </div>
            <div className="h-8 rounded bg-[var(--surface-elevated)]" />
          </div>
        </div>
      ) : (
        <div className="relative z-10 hidden h-28 w-16 shrink-0 flex-col justify-between rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-sm sm:flex">
          <div className="mx-auto h-1 w-5 rounded-full bg-[var(--border)]" />
          <div className="space-y-1">
            <div className="h-2 w-full rounded bg-[var(--accent)] opacity-70" />
            <div className="h-5 w-full rounded bg-[var(--surface-elevated)]" />
            <div className="h-5 w-full rounded bg-[var(--surface-elevated)]" />
          </div>
          <div className="mx-auto h-1 w-4 rounded-full bg-[var(--border)]" />
        </div>
      )}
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
          className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <span>{link.label}</span>
          <svg
            aria-hidden="true"
            className="h-3.5 w-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M7 17L17 7M7 7h10v10" />
          </svg>
        </a>
      ))}
      {isPrivateFastGuardRepo(project.links.repo) && (
        <span className="inline-flex min-h-9 items-center rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-1 text-xs text-[var(--text-muted)]">
          Private Repo
        </span>
      )}
    </div>
  );
}

export function ProjectsSection({ items }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<FilterCategory>("All");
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

  // Fallback for browsers without <dialog closedby="any"> (e.g. Safari)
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

  const tabs: FilterCategory[] = ["All", "Mobile App", "Web App"];

  return (
    <section id="projects" className="scroll-mt-24 py-16">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            Selected Work
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
            Shipped Applications &amp; Projects
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)]">
            Production Android and iOS builds alongside web tooling from my
            resume and GitHub repositories.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter projects by platform"
          className="inline-flex w-fit rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1"
        >
          {tabs.map((tab) => {
            const selected = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setFilter(tab)}
                className={`min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  selected
                    ? "bg-[var(--accent)] text-[var(--accent-contrast)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                {tab === "All" ? "All" : `${tab}s`} ({counts[tab]})
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {filtered.map((project) => (
          <article
            key={project.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-colors hover:border-[var(--accent)]"
          >
            <ProjectPreview project={project} />

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <PlatformBadges project={project} />
                <h3 className="mt-3 text-xl font-bold tracking-tight text-[var(--text)]">
                  {project.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {project.description}
                </p>

                <ul className="mt-4 space-y-1.5 text-sm text-[var(--text-muted)]">
                  {project.highlights.slice(0, 2).map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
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
                      className="rounded-md bg-[var(--surface-elevated)] px-2 py-0.5 font-mono text-xs text-[var(--text-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 5 && (
                    <span className="rounded-md bg-[var(--surface-elevated)] px-2 py-0.5 font-mono text-xs text-[var(--text-muted)]">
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
                    className="inline-flex min-h-9 items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[var(--accent)] hover:bg-[var(--accent-soft)] cursor-pointer"
                  >
                    <span>Details</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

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
                  className="mt-2 text-xl font-bold tracking-tight text-[var(--text)]"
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
                className="inline-flex min-h-10 min-w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] hover:bg-[var(--surface-elevated)] cursor-pointer"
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
                <p className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-xs text-[var(--text-muted)]">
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
                  className="min-h-10 rounded-lg bg-[var(--surface-elevated)] px-4 py-2 text-sm font-medium text-[var(--text)] hover:bg-[var(--border)] cursor-pointer"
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
