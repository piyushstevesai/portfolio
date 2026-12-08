"use client";

import { useState } from "react";
import { AnimatedHeadline } from "@/components/AnimatedHeadline";
import { Reveal } from "@/components/Reveal";
import { TechMarquee } from "@/components/TechMarquee";
import type { SkillGroup, SkillSource } from "@/data/skills";

type SkillTab = "all" | "both" | "github";

interface SkillsSectionProps {
  groups: SkillGroup[];
}

const badgeLabel: Record<SkillSource, string> = {
  both: "Core Stack",
  github: "GitHub",
  resume: "Platform",
};

export function SkillsSection({ groups }: SkillsSectionProps) {
  const [filter, setFilter] = useState<SkillTab>("all");

  const filterButtons: { id: SkillTab; label: string }[] = [
    { id: "all", label: "All Skills" },
    { id: "both", label: "Core Stack" },
    { id: "github", label: "GitHub Repos" },
  ];

  const marqueeItems = groups
    .flatMap((g) => g.skills.map((s) => s.name))
    .slice(0, 18);

  return (
    <section id="skills" className="scroll-mt-24 py-16">
      <div className="mb-10 flex flex-col gap-5 border-b border-[var(--border)] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            Technical Stack
          </p>
          <AnimatedHeadline
            as="h2"
            underline
            className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl"
            segments={[
              { text: "Skills &" },
              { text: "Ecosystem.", accent: true },
            ]}
          />
          <p className="mt-3 max-w-2xl text-sm text-[var(--text-muted)]">
            Core languages, mobile SDKs, state management, and production tooling
            used across Android, iOS, and web builds.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter skills by stack category"
          className="inline-flex w-fit flex-wrap gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] p-1"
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
                className={`min-h-9 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? "bg-[var(--accent)] text-white shadow-sm"
                    : "text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>
      </div>

      <Reveal>
        <TechMarquee items={marqueeItems} />
      </Reveal>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {groups.map((group, idx) => {
          const visibleSkills =
            filter === "all"
              ? group.skills
              : group.skills.filter((s) => s.source === filter);

          if (visibleSkills.length === 0) return null;

          return (
            <Reveal key={group.id} delayMs={idx * 60}>
              <div className="bento-card group h-full rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                    {group.category}
                  </h3>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {visibleSkills.length}
                  </span>
                </div>

                <ul className="mt-4 space-y-2">
                  {visibleSkills.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center justify-between gap-2 rounded-xl border border-transparent bg-[var(--bg)]/60 px-3 py-2 text-sm transition-colors hover:border-[var(--border)]"
                    >
                      <span className="font-medium text-[var(--text)]">
                        {skill.name}
                      </span>
                      <span className="shrink-0 rounded-full bg-[var(--surface-elevated)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                        {badgeLabel[skill.source]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
