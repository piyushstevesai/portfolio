"use client";

import { useEffect, useState } from "react";

type Scheme = "light" | "dark";

function getEffectiveScheme(): Scheme {
  if (typeof document === "undefined") return "dark";
  const meta = document.querySelector<HTMLMetaElement>(
    'meta[name="color-scheme"]'
  );
  return meta?.content === "light" ? "light" : "dark";
}

interface ThemeToggleProps {
  compactOnHero?: boolean;
}

export function ThemeToggle({ compactOnHero = false }: ThemeToggleProps) {
  const [renderedScheme, setRenderedScheme] = useState<Scheme>("dark");

  useEffect(() => {
    const sync = () => setRenderedScheme(getEffectiveScheme());
    sync();

    const onStorage = (e: StorageEvent) => {
      if (e.key !== "color-scheme") return;
      const meta = document.querySelector<HTMLMetaElement>(
        'meta[name="color-scheme"]'
      );
      if (meta) {
        meta.content = e.newValue === "light" ? "light" : "dark";
      }
      sync();
    };

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  function handleToggle() {
    const current = getEffectiveScheme();
    const target: Scheme = current === "dark" ? "light" : "dark";
    const meta = document.querySelector<HTMLMetaElement>(
      'meta[name="color-scheme"]'
    );

    if (target === "dark") {
      try {
        localStorage.removeItem("color-scheme");
      } catch {
        // Ignore storage restrictions
      }
      if (meta) meta.content = "dark";
    } else {
      try {
        localStorage.setItem("color-scheme", "light");
      } catch {
        // Ignore storage restrictions
      }
      if (meta) meta.content = "light";
    }

    setRenderedScheme(target);
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={
        renderedScheme === "dark"
          ? "Switch to light color scheme"
          : "Switch to dark color scheme"
      }
      className={
        compactOnHero
          ? "inline-flex min-h-9 min-w-9 items-center justify-center rounded-full border border-white/25 bg-black/20 px-2.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition-colors hover:bg-black/35 cursor-pointer"
          : "inline-flex min-h-9 min-w-9 items-center justify-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)] cursor-pointer"
      }
    >
      <span className="theme-icon-dark items-center gap-1" aria-hidden="true">
        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      </span>
      <span className="theme-icon-light items-center gap-1" aria-hidden="true">
        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
      </span>
    </button>
  );
}
