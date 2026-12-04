"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Check,
  Factory,
  Home,
  Shield,
  Store,
  Warehouse,
} from "lucide-react";

const SPACES = [
  {
    id: "residential",
    title: "Residential",
    tag: "Homes & Villas",
    summary:
      "Discreet smart protection around your home, gates, and entry points with instant mobile visibility.",
    zone: "ZONE-01 // PERIMETER & ENTRY",
    icon: Home,
    points: ["IP cameras", "Remote viewing", "Access control"],
  },
  {
    id: "commercial",
    title: "Commercial",
    tag: "Offices & Towers",
    summary:
      "Reliable networks, controlled floor/door access, and clean cabling built for busy daily operations.",
    zone: "ZONE-02 // NETWORK & ACCESS",
    icon: Building2,
    points: ["Structured cabling", "Wi-Fi", "Secure access"],
  },
  {
    id: "retail",
    title: "Retail",
    tag: "Stores & Showrooms",
    summary:
      "Responsive intrusion detection, smart alarms, and central control panels to safeguard stock and staff.",
    zone: "ZONE-03 // DETECTION & ALARMS",
    icon: Store,
    points: ["Detection", "Alarms", "Control panels"],
  },
  {
    id: "industrial",
    title: "Industrial",
    tag: "Plants & Sites",
    summary:
      "Rugged video monitoring, site audio, and controlled entry points engineered for demanding environments.",
    zone: "ZONE-04 // SITE & ENTRY",
    icon: Factory,
    points: ["Video", "Audio", "Door entry"],
  },
  {
    id: "warehousing",
    title: "Warehousing",
    tag: "Logistics & Hubs",
    summary:
      "Clear zoned audio, public address coverage, and multi-area control across large storage floors.",
    zone: "ZONE-05 // ZONED AUDIO & PA",
    icon: Warehouse,
    points: ["Background music", "Public address", "Multi-room"],
  },
] as const;

export default function SolutionsBySpace() {
  const [activeId, setActiveId] = useState<(typeof SPACES)[number]["id"]>(
    "residential",
  );

  const activeSpace =
    SPACES.find((space) => space.id === activeId) ?? SPACES[0];
  const ActiveIcon = activeSpace.icon;

  return (
    <section
      id="solutions-by-space"
      aria-labelledby="solutions-by-space-heading"
      className="relative w-full overflow-x-clip bg-bg pt-8 pb-14 md:pt-10 md:pb-20 lg:pt-12 lg:pb-24"
    >
      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Heading */}
        <div className="mx-auto mb-8 flex max-w-[640px] flex-col items-center gap-2.5 text-center lg:mb-10">
          <span className="inline-flex items-center gap-2 rounded-pill border border-electric/25 bg-softwhite px-4 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-deepcyan shadow-[6px_6px_14px_rgba(6,28,60,0.08),-6px_-6px_14px_rgba(255,255,255,0.9)]">
            <span className="size-1.5 rounded-full bg-orange" />
            Solutions By Space
          </span>

          <h2
            id="solutions-by-space-heading"
            className="font-display text-[1.8rem] font-semibold leading-[1.15] tracking-[-0.02em] text-midnight sm:text-[2.25rem] lg:text-[2.6rem]"
          >
            Built around <span className="text-electric">every space</span> you
            protect
          </h2>

          <p className="max-w-[52ch] text-[0.95rem] leading-relaxed text-fg-muted md:text-base">
            Select a space to see how we tailor surveillance, access, network,
            and audio systems to the environment.
          </p>
        </div>

        {/* Interactive split */}
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left selector list */}
          <div
            role="tablist"
            aria-label="Property types"
            className="flex flex-col justify-center gap-3 lg:col-span-5"
          >
            {SPACES.map((space, idx) => {
              const Icon = space.icon;
              const isActive = space.id === activeId;

              return (
                <button
                  key={space.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(space.id)}
                  className={`group flex w-full items-center justify-between gap-4 rounded-tl-3xl rounded-br-3xl border px-4 py-3.5 text-left transition-all duration-300 ${
                    isActive
                      ? "border-electric bg-electric text-softwhite shadow-[0_14px_30px_-10px_rgba(16,149,192,0.55)]"
                      : "border-midnight/10 bg-softwhite text-midnight shadow-[8px_8px_20px_rgba(6,28,60,0.1),-6px_-6px_16px_rgba(255,255,255,0.9)] hover:-translate-y-0.5 hover:border-electric/45 hover:shadow-[12px_14px_26px_rgba(6,28,60,0.14),-8px_-8px_20px_rgba(255,255,255,0.95)]"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`font-mono text-xs font-semibold ${
                        isActive ? "text-softwhite/90" : "text-electric"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>

                    <span
                      className={`flex size-10 shrink-0 items-center justify-center rounded-tl-xl rounded-br-xl transition-all duration-300 ${
                        isActive
                          ? "bg-softwhite/20 text-softwhite"
                          : "border border-electric/20 bg-bg text-deepcyan shadow-[4px_4px_10px_rgba(6,28,60,0.08),-3px_-3px_8px_rgba(255,255,255,0.95)] group-hover:border-electric group-hover:bg-electric group-hover:text-softwhite"
                      }`}
                    >
                      <Icon className="size-4" strokeWidth={2} />
                    </span>

                    <div>
                      <p className="font-display text-base font-semibold leading-tight">
                        {space.title}
                      </p>
                      <p
                        className={`text-xs ${
                          isActive ? "text-softwhite/85" : "text-fg-muted"
                        }`}
                      >
                        {space.tag}
                      </p>
                    </div>
                  </div>

                  <ArrowRight
                    className={`size-4 shrink-0 transition-transform duration-300 ${
                      isActive
                        ? "translate-x-0.5 text-softwhite"
                        : "text-fg-muted group-hover:translate-x-1 group-hover:text-electric"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right active space stage */}
          <div className="relative lg:col-span-7">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-tl-[36px] rounded-br-[36px] border border-midnight/10 bg-softwhite p-6 text-midnight shadow-[12px_12px_28px_rgba(6,28,60,0.12),-10px_-10px_24px_rgba(255,255,255,0.92),inset_0_1px_0_rgba(255,255,255,0.95)] sm:p-8 lg:p-10">
              {/* Curved top-edge accent */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-deepcyan via-electric to-midnight opacity-85"
              />

              {/* Top-right wavy electric corner accent */}
              <svg
                viewBox="0 0 180 120"
                aria-hidden="true"
                className="pointer-events-none absolute -right-1 -top-1 h-24 w-36 opacity-80"
              >
                <defs>
                  <linearGradient
                    id="spaceWavyTopRightGrad"
                    x1="100%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#0F4B73" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#1095C0" stopOpacity="0.1" />
                  </linearGradient>
                </defs>
                <path
                  d="M 18 0 C 34 38, 74 24, 90 62 C 106 100, 146 86, 180 120 L 180 0 Z"
                  fill="url(#spaceWavyTopRightGrad)"
                />
                <path
                  d="M 18 0 C 34 38, 74 24, 90 62 C 106 100, 146 86, 180 120"
                  stroke="#1095C0"
                  strokeOpacity="0.45"
                  strokeWidth="2"
                  fill="none"
                />
              </svg>

              {/* Bottom-left wavy electric corner accent */}
              <svg
                viewBox="0 0 180 120"
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1 -left-1 h-24 w-36 opacity-80"
              >
                <defs>
                  <linearGradient
                    id="spaceWavyBottomLeftGrad"
                    x1="0%"
                    y1="100%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#0F4B73" stopOpacity="0.26" />
                    <stop offset="100%" stopColor="#1095C0" stopOpacity="0.1" />
                  </linearGradient>
                </defs>
                <path
                  d="M 0 0 C 34 34, 74 20, 90 58 C 106 96, 146 82, 162 120 L 0 120 Z"
                  fill="url(#spaceWavyBottomLeftGrad)"
                />
                <path
                  d="M 0 0 C 34 34, 74 20, 90 58 C 106 96, 146 82, 162 120"
                  stroke="#1095C0"
                  strokeOpacity="0.42"
                  strokeWidth="2"
                  fill="none"
                />
              </svg>

              <div className="relative z-10">
                {/* Top status row */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-midnight/10 pb-4 pt-1">
                  <span className="font-mono text-xs font-semibold tracking-wider text-deepcyan">
                    {activeSpace.zone}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-pill border border-electric/25 bg-electric/10 px-3 py-1 text-xs font-medium text-midnight">
                    <span className="size-1.5 rounded-full bg-orange" />
                    {activeSpace.tag}
                  </span>
                </div>

                {/* Icon + Title + Summary */}
                <div className="mt-6 flex items-start gap-4 sm:items-center">
                  <div className="flex size-14 shrink-0 items-center justify-center rounded-tl-2xl rounded-br-2xl border border-electric/25 bg-bg text-electric shadow-[5px_5px_12px_rgba(6,28,60,0.09),-4px_-4px_10px_rgba(255,255,255,0.95)]">
                    <ActiveIcon className="size-7" strokeWidth={1.8} />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-midnight sm:text-3xl">
                      {activeSpace.title}
                    </h3>
                    <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-fg-muted sm:text-base">
                      {activeSpace.summary}
                    </p>
                  </div>
                </div>

                {/* Capabilities */}
                <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {activeSpace.points.map((point) => (
                    <li
                      key={point}
                      className="group/item flex items-center gap-2.5 rounded-tl-2xl rounded-br-2xl border border-midnight/10 bg-bg px-3.5 py-3 text-sm font-medium text-midnight shadow-[5px_5px_12px_rgba(6,28,60,0.08),-4px_-4px_10px_rgba(255,255,255,0.92)] transition-all duration-300 hover:-translate-y-0.5 hover:border-electric/45"
                    >
                      <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-electric text-softwhite transition-transform duration-300 group-hover/item:scale-105">
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom bar + CTA */}
              <div className="relative z-10 mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-midnight/10 pt-5">
                <div className="flex items-center gap-2 text-xs text-fg-muted">
                  <Shield className="size-4 text-electric" />
                  <span>Custom site survey &amp; system design included</span>
                </div>

                <Link
                  href={`/services#${activeSpace.id}`}
                  className="group/cta relative inline-flex h-11 items-center justify-center gap-2.5 overflow-hidden rounded-pill bg-electric px-6 text-sm font-semibold text-softwhite shadow-[8px_8px_20px_rgba(15,75,115,0.25),-4px_-4px_10px_rgba(255,255,255,0.9)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-deepcyan hover:shadow-[0_14px_28px_-6px_rgba(16,149,192,0.65)] active:translate-y-0"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-softwhite/30 to-transparent transition-transform duration-700 ease-out group-hover/cta:translate-x-full"
                  />
                  <span className="relative z-10">
                    Explore {activeSpace.title}
                  </span>
                  <ArrowRight
                    className="relative z-10 size-4 transition-transform duration-300 group-hover/cta:translate-x-1.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}