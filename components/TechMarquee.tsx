"use client";

import { useState } from "react";

interface TechMarqueeProps {
  items: string[];
}

export function TechMarquee({ items }: TechMarqueeProps) {
  const [paused, setPaused] = useState(false);

  return (
    <div className="mb-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/80 p-3">
      <div className="mb-2 flex items-center justify-between px-2">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
          Verified Stack Stream
        </span>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text)] cursor-pointer"
        >
          <span>{paused ? "Play" : "Pause"}</span>
        </button>
      </div>

      <div className="marquee-wrap relative overflow-hidden py-1">
        <div
          className="marquee-track flex w-max gap-3"
          data-paused={paused ? "true" : "false"}
        >
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1 ? "true" : undefined}
              className="flex shrink-0 items-center gap-3"
            >
              {items.map((item) => (
                <span
                  key={`${dup}-${item}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)] px-4 py-1.5 font-mono text-xs font-medium text-[var(--text)]"
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                  />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

