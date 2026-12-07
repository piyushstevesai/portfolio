"use client";

import { useState } from "react";
import type { SkillGroup, SkillSource } from "@/data/skills";

type SourceFilter = "all" | SkillSource;

interface SkillsSectionProps {
  groups: SkillGroup[];
}

const sourceBadgeLabel: Record<SkillSource, string> = {
  both: "Resume + GitHub",
  resume: "Resume",
  github: "GitHub",
};

export function SkillsSection({ groups }: SkillsSectionProps) {
  const [filter, setFilter] = useState<SourceFilter>("all");

  const filterButtons: { id: SourceFilter; label: string }[] = [
    { id: "all", label: "All Skills" },
    { id: "both", label: "Resume + GitHub" },
    { id: "github", label: "GitHub Dependencies" },
    { id: "resume", label: "Resume" },
  ];

  return (
    <section id="skills" className="scroll-mt-24 py-16">
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            Technical Stack
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
            Verified Skills &amp; Ecosystem
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)]">
            Cross-checked across my resume and public GitHub repository
            dependencies.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter skills by verification source"
          className="inline-flex flex-wrap gap-1 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1"
        >
          {filterButtons.map((btn) => {
            const active = filter === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(btn.id)}
                className={`min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-[var(--accent)] text-[var(--accent-contrast)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {groups.map((group) => {
          const visibleSkills =
            filter === "all"
              ? group.skills
              : group.skills.filter((s) => s.source === filter);

          if (visibleSkills.length === 0) return null;

          return (
            <div
              key={group.id}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
            >
              <h3 className="text-base font-bold text-[var(--text)]">
                {group.category}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {visibleSkills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-center justify-between gap-2 text-sm"
                  >
                    <span className="font-medium text-[var(--text)]">
                      {skill.name}
                    </span>
                    <span className="shrink-0 rounded-md bg-[var(--surface-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                      {sourceBadgeLabel[skill.source]}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}

