"use client";

import { useEffect, useState } from "react";

const roles = [
  "React Native Developer",
  "Cross-Platform Android & iOS",
  "React.js & Next.js Engineer",
];

export function RoleTicker() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/25 px-3.5 py-1 font-mono text-xs font-medium text-white backdrop-blur-sm">
      <span
        aria-hidden="true"
        className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"
      />
      <span key={roles[index]} className="role-ticker-item">
        {roles[index]}
      </span>
    </div>
  );
}
