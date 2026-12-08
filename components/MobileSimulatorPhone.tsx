"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { ProjectItem } from "@/data/projects";
import { isTodo } from "@/lib/helpers";

interface MobileSimulatorPhoneProps {
  storeApps: ProjectItem[];
}

interface StoreMeta {
  icon: string;
  storeTitle: string;
  publisher: string;
  category: string;
  version?: string;
}

const storeMetadataById: Record<string, StoreMeta> = {
  "security-guard-bank": {
    icon: "/images/apps/fastguard-icon.jpg",
    storeTitle: "SECURITY GUARD BANK",
    publisher: "UNIQUE SURVEILLANCE, LLC",
    category: "Business",
    version: "v9.1.2",
  },
  "agnicar-rentals": {
    icon: "/images/apps/agnicar-icon.jpg",
    storeTitle: "AGNI CAR",
    publisher: "Young Decade IT Software Solution LLP",
    category: "Travel",
    version: "v2.0",
  },
  "iraq-cranes": {
    icon: "/images/apps/iraqcranes-icon.png",
    storeTitle: "Iraq Cranes (كرين العراق)",
    publisher: "com.roadsideassistance",
    category: "Roadside Assistance",
  },
};

function AppleIcon() {
  return (
    <svg aria-hidden="true" className="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.67-.81 1.12-1.94.99-3.07-.96.04-2.12.64-2.81 1.45-.61.7-.115 1.85-.99 2.96 1.07.08 2.15-.53 2.81-1.34z" />
    </svg>
  );
}

function PlayStoreIcon() {
  return (
    <svg aria-hidden="true" className="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
      <path d="M3.61 1.814L13.793 12 3.61 22.186a1.77 1.77 0 0 1-.41-1.143V2.957c0-.436.153-.832.41-1.143zm11.244 11.246l2.838 2.838-11.96 6.827 9.122-9.665zm3.791-1.884l2.332 1.331c.79.45.79 1.536 0 1.986l-2.332 1.331-3.133-3.133 3.133-3.515zM5.732 1.275l11.96 6.827-2.838 2.838-9.122-9.665z" />
    </svg>
  );
}

export function MobileSimulatorPhone({
  storeApps,
}: MobileSimulatorPhoneProps) {
  const [phoneIdx, setPhoneIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const safeIdx = phoneIdx % Math.max(storeApps.length, 1);
  const currentApp = storeApps[safeIdx];

  useEffect(() => {
    if (paused || drawerOpen || storeApps.length <= 1) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setPhoneIdx((prev) => (prev + 1) % storeApps.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [paused, drawerOpen, storeApps.length]);

  if (!currentApp) return null;

  const meta = storeMetadataById[currentApp.id];
  const hasIos = !isTodo(currentApp.links.ios);
  const hasAndroid = !isTodo(currentApp.links.android);

  return (
    <aside
      aria-label="Live App Store and Google Play Showcase"
      className="hero-phone-float relative mx-auto mt-10 w-[268px] sm:w-[278px] lg:absolute lg:-bottom-12 lg:right-8 lg:z-30 lg:mt-0"
    >
      {/* Brushed Metallic Titanium Frame */}
      <div className="relative rounded-[2.85rem] bg-gradient-to-b from-zinc-600 via-zinc-800 to-zinc-700 p-[2px] shadow-[0_36px_80px_-14px_rgba(0,0,0,0.92)]">
        {/* Side Hardware Buttons */}
        <span
          aria-hidden="true"
          className="absolute -left-[3px] top-20 h-6 w-[3px] rounded-l-sm bg-zinc-500"
        />
        <span
          aria-hidden="true"
          className="absolute -left-[3px] top-30 h-10 w-[3px] rounded-l-sm bg-zinc-500"
        />
        <span
          aria-hidden="true"
          className="absolute -left-[3px] top-43 h-10 w-[3px] rounded-l-sm bg-zinc-500"
        />
        <span
          aria-hidden="true"
          className="absolute -right-[3px] top-32 h-14 w-[3px] rounded-r-sm bg-zinc-500"
        />

        {/* Thin Glossy Black Bezel */}
        <div className="relative rounded-[2.75rem] bg-[#070709] p-[9px]">
          {/* Edge-to-Edge OLED Screen */}
          <div className="relative flex h-[488px] flex-col overflow-hidden rounded-[2.2rem] bg-[#0e0e11] text-white">
            {/* Subtle Glass Specular Reflection */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-30 bg-gradient-to-br from-white/[0.07] via-transparent to-transparent"
            />

            {/* Integrated Top Notch + Dark App Header */}
            <div className="relative z-20 bg-[#121215] px-4 pb-2.5 pt-2">
              <div
                aria-hidden="true"
                className="mx-auto mb-2.5 flex h-4 w-28 items-center justify-center gap-2 rounded-b-xl bg-[#070709]"
              >
                <span className="h-1 w-9 rounded-full bg-zinc-800" />
                <span className="h-1.5 w-1.5 rounded-full bg-zinc-700" />
              </div>

              <div className="flex items-center justify-between">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-white font-mono text-[10px] font-extrabold text-[#111]">
                  PR
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPaused((p) => !p)}
                    aria-label={paused ? "Resume store carousel" : "Pause store carousel"}
                    className="font-mono text-[10px] text-zinc-400 hover:text-white cursor-pointer"
                  >
                    {paused ? "Play" : "Live"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen((d) => !d)}
                    aria-expanded={drawerOpen}
                    aria-label={drawerOpen ? "Show store listing" : "Show all store apps"}
                    className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-white/90 hover:bg-white/10 cursor-pointer"
                  >
                    <svg
                      aria-hidden="true"
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      {drawerOpen ? (
                        <path d="M18 6L6 18M6 6l12 12" />
                      ) : (
                        <path d="M4 7h16M4 12h16M4 17h16" />
                      )}
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Store App Body */}
            <div className="hero-fiery-card relative flex flex-1 flex-col justify-between px-4 pb-3.5 pt-4">
              {drawerOpen ? (
                <div className="phone-slide-enter flex flex-1 flex-col justify-between">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-white/80">
                      Published Store Apps ({storeApps.length})
                    </p>
                    <div className="mt-3 space-y-2.5">
                      {storeApps.map((app, idx) => {
                        const appMeta = storeMetadataById[app.id];
                        const active = idx === safeIdx;
                        return (
                          <button
                            key={app.id}
                            type="button"
                            onClick={() => {
                              setPhoneIdx(idx);
                              setDrawerOpen(false);
                            }}
                            className={`flex w-full items-center gap-3 rounded-2xl border p-2.5 text-left transition-colors cursor-pointer ${
                              active
                                ? "border-white bg-black/50"
                                : "border-white/20 bg-black/25 hover:bg-black/40"
                            }`}
                          >
                            {appMeta && (
                              <Image
                                src={appMeta.icon}
                                alt={`${appMeta.storeTitle} icon`}
                                width={40}
                                height={40}
                                className="h-10 w-10 shrink-0 rounded-xl bg-white object-cover"
                              />
                            )}
                            <div className="min-w-0 flex-1">
                              <p className="truncate font-display text-xs font-bold text-white">
                                {appMeta?.storeTitle ?? app.name}
                              </p>
                              <p className="truncate font-mono text-[9px] text-white/75">
                                {!isTodo(app.links.ios) && !isTodo(app.links.android)
                                  ? "App Store & Google Play"
                                  : !isTodo(app.links.ios)
                                    ? "App Store"
                                    : "Google Play"}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : (
                <div
                  key={currentApp.id}
                  className="phone-slide-enter flex flex-1 flex-col justify-between"
                >
                  {/* Real Store Header Card */}
                  <div className="rounded-2xl border border-white/15 bg-black/55 p-3.5 backdrop-blur-md">
                    <div className="flex items-start gap-3">
                      {meta && (
                        <Image
                          src={meta.icon}
                          alt={`${meta.storeTitle} app icon`}
                          width={54}
                          height={54}
                          className="h-[54px] w-[54px] shrink-0 rounded-2xl border border-white/15 bg-white object-cover shadow-md"
                        />
                      )}
                      <div className="min-w-0 flex-1">
                        <span className="inline-flex items-center gap-1 font-mono text-[9px] font-semibold uppercase tracking-wider text-emerald-300">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          Live on Store
                        </span>
                        <h2 className="mt-0.5 truncate font-display text-sm font-extrabold text-white">
                          {meta?.storeTitle ?? currentApp.name}
                        </h2>
                        <p className="truncate text-[10px] text-zinc-300">
                          {meta?.publisher ?? currentApp.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[10px] text-zinc-300">
                      <span>{meta?.category ?? "Mobile App"}</span>
                      <span>
                        {meta?.version ? `${meta.version} · ` : ""}
                        React Native
                      </span>
                    </div>
                  </div>

                  {/* Key Features Summary */}
                  <div className="rounded-2xl border border-white/15 bg-black/40 p-3.5 backdrop-blur-sm">
                    <p className="font-mono text-[9px] uppercase tracking-wider text-white/70">
                      Production Features
                    </p>
                    <ul className="mt-2 space-y-1.5 text-[11px] leading-snug text-white/90">
                      {currentApp.highlights.slice(0, 2).map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff7847]"
                          />
                          <span className="line-clamp-2">{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Direct App Store & Google Play Buttons */}
                  <div className="space-y-2.5">
                    <div
                      className={`grid gap-2 ${
                        hasIos && hasAndroid ? "grid-cols-2" : "grid-cols-1"
                      }`}
                    >
                      {hasIos && (
                        <a
                          href={currentApp.links.ios}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Download ${meta?.storeTitle ?? currentApp.name} on the Apple App Store`}
                          className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-xl bg-white px-3 py-2 text-[11px] font-bold text-[#111] shadow-sm transition-transform hover:scale-[1.02]"
                        >
                          <AppleIcon />
                          <span>App Store</span>
                        </a>
                      )}
                      {hasAndroid && (
                        <a
                          href={currentApp.links.android}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Get ${meta?.storeTitle ?? currentApp.name} on Google Play`}
                          className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-xl border border-white/70 bg-black/45 px-3 py-2 text-[11px] font-bold text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#111]"
                        >
                          <PlayStoreIcon />
                          <span>Google Play</span>
                        </a>
                      )}
                    </div>

                    {/* Pager Dots */}
                    <div className="flex items-center justify-center gap-1.5 pt-0.5">
                      {storeApps.map((app, idx) => (
                        <button
                          key={app.id}
                          type="button"
                          aria-label={`View ${app.name} store listing`}
                          onClick={() => setPhoneIdx(idx)}
                          className={`h-1.5 rounded-full transition-all cursor-pointer ${
                            idx === safeIdx
                              ? "w-5 bg-white"
                              : "w-1.5 bg-white/40 hover:bg-white/75"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Bottom Home Gesture Bar */}
              <div className="mt-2.5 flex justify-center">
                <span
                  aria-hidden="true"
                  className="h-1 w-24 rounded-full bg-white/55"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
