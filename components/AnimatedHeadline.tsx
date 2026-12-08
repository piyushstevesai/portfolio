"use client";

import { useEffect, useRef } from "react";

interface HeadlineSegment {
  text: string;
  accent?: boolean;
}

interface AnimatedHeadlineProps {
  as?: "h1" | "h2";
  segments: HeadlineSegment[];
  className?: string;
  underline?: boolean;
  tabIndex?: number;
}

export function AnimatedHeadline({
  as = "h2",
  segments,
  className = "",
  underline = false,
  tabIndex,
}: AnimatedHeadlineProps) {
  const rootRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      el.dataset.visible = "true";
      return;
    }

    const triggerEntrance = () => {
      el.dataset.visible = "false";
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          el.dataset.visible = "true";
        });
      });
    };

    if (as === "h1") {
      triggerEntrance();
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      triggerEntrance();
      return;
    }

    el.dataset.visible = "false";

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.dataset.visible = "true";
            observer.disconnect();
          }
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [as]);

  const flatWords = segments.flatMap((seg, segIdx) =>
    seg.text.split(" ").map((word, wordIdx, arr) => ({
      word,
      accent: Boolean(seg.accent),
      hasSpace: wordIdx < arr.length - 1 || segIdx < segments.length - 1,
      key: `${segIdx}-${wordIdx}`,
    }))
  );

  const Tag = as;

  return (
    <Tag
      ref={rootRef}
      tabIndex={tabIndex}
      data-visible="true"
      className={`headline-root ${className}`}
    >
      {flatWords.map((item, idx) => (
        <span
          key={item.key}
          className="inline-block overflow-hidden align-bottom"
        >
          <span
            style={{ transitionDelay: `${idx * 65}ms` }}
            className={`headline-word ${
              item.accent
                ? "headline-shimmer bg-gradient-to-r from-[var(--accent)] via-[var(--accent-secondary)] to-[var(--accent)] bg-clip-text text-transparent"
                : ""
            }`}
          >
            {item.word}
          </span>
          {item.hasSpace ? <span>&nbsp;</span> : null}
        </span>
      ))}
      {underline && (
        <span
          aria-hidden="true"
          className="headline-underline mt-3 block h-[3px] w-20 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-secondary)]"
        />
      )}
    </Tag>
  );
}
