"use client";

import { useEffect, useState } from "react";

type Scheme = "light" | "dark";

function getSystemScheme(): Scheme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function getEffectiveScheme(): Scheme {
  if (typeof document === "undefined") return "light";
  const meta = document.querySelector<HTMLMetaElement>(
    'meta[name="color-scheme"]'
  );
  if (meta?.content === "light" || meta?.content === "dark") {
    return meta.content;
  }
  return getSystemScheme();
}

export function ThemeToggle() {
  const [renderedScheme, setRenderedScheme] = useState<Scheme>("light");

  useEffect(() => {
    const sync = () => setRenderedScheme(getEffectiveScheme());
    sync();

    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = () => sync();
    const onStorage = (e: StorageEvent) => {
      if (e.key !== "color-scheme") return;
      const meta = document.querySelector<HTMLMetaElement>(
        'meta[name="color-scheme"]'
      );
      if (meta) {
        meta.content =
          e.newValue === "light" || e.newValue === "dark"
            ? e.newValue
            : "light dark";
      }
      sync();
    };

    mq.addEventListener("change", onSystemChange);
    window.addEventListener("storage", onStorage);
    return () => {
      mq.removeEventListener("change", onSystemChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  function handleToggle() {
    const current = getEffectiveScheme();
    const target: Scheme = current === "dark" ? "light" : "dark";
    const system = getSystemScheme();
    const meta = document.querySelector<HTMLMetaElement>(
      'meta[name="color-scheme"]'
    );

    if (target === system) {
      try {
        localStorage.removeItem("color-scheme");
      } catch {
        // Ignore storage restrictions
      }
      if (meta) meta.content = "light dark";
    } else {
      try {
        localStorage.setItem("color-scheme", target);
      } catch {
        // Ignore storage restrictions
      }
      if (meta) meta.content = target;
    }

    setRenderedScheme(target);
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      className="inline-flex min-h-10 min-w-10 items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm font-medium text-[var(--text)] transition-colors hover:bg-[var(--surface-elevated)] cursor-pointer"
      aria-label={
        renderedScheme === "dark"
          ? "Switch to light color scheme"
          : "Switch to dark color scheme"
      }
    >
      <span className="theme-icon-dark items-center gap-1.5" aria-hidden="true">
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
        <span className="hidden sm:inline">Dark</span>
      </span>
      <span className="theme-icon-light items-center gap-1.5" aria-hidden="true">
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
        <span className="hidden sm:inline">Light</span>
      </span>
    </button>
  );
}

