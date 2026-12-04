import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";

interface ButtonConfig {
  text: string;
  href: string;
  icon?: LucideIcon;
}

interface PageHeroProps {
  title: string;
  subtitle: string;
  eyebrow?: string;
  primaryButton?: ButtonConfig;
  secondaryButton?: ButtonConfig;
}

/* ------------------------------------------------------------------ */
/*  Round shapes in different edge styles, in orange and blue          */
/*  scallop = bumps out · petal = bumps in · wave = sine ripple · dots */
/* ------------------------------------------------------------------ */

/** Circle whose edge is made of arcs. sweep 1 = bumps out, 0 = bumps in. */
function scallopPath(
  cx: number,
  cy: number,
  radius: number,
  bumps: number,
  bulge = 0.6,
  sweep: 0 | 1 = 1,
) {
  const chord = 2 * radius * Math.sin(Math.PI / bumps);
  const r = chord * bulge;
  let d = "";
  for (let i = 0; i <= bumps; i++) {
    const a = (i / bumps) * Math.PI * 2;
    const x = (cx + radius * Math.cos(a)).toFixed(1);
    const y = (cy + radius * Math.sin(a)).toFixed(1);
    d +=
      i === 0
        ? `M${x} ${y}`
        : `A${r.toFixed(1)} ${r.toFixed(1)} 0 0 ${sweep} ${x} ${y}`;
  }
  return d + "Z";
}

/** Circle whose radius ripples smoothly like a wave. */
function wavyPath(
  cx: number,
  cy: number,
  radius: number,
  amplitude: number,
  lobes: number,
  steps = 200,
) {
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const r = radius + amplitude * Math.sin(lobes * a);
    const x = (cx + r * Math.cos(a)).toFixed(1);
    const y = (cy + r * Math.sin(a)).toFixed(1);
    d += `${i === 0 ? "M" : "L"}${x} ${y}`;
  }
  return d + "Z";
}

/** Points on a ring, used for a ring of small dots. */
function ringPoints(cx: number, cy: number, radius: number, count: number) {
  return Array.from({ length: count }, (_, i) => {
    const a = (i / count) * Math.PI * 2;
    return { x: cx + radius * Math.cos(a), y: cy + radius * Math.sin(a) };
  });
}

// Big circle (A) and small circle (B) centres inside the 400x320 viewBox
const A = { x: 290, y: 110 };
const B = { x: 120, y: 195 };

const BIG_SCALLOP = scallopPath(A.x, A.y, 118, 18, 0.62);
const BIG_INNER = scallopPath(A.x, A.y, 82, 18, 0.62);
const BIG_WAVE = wavyPath(A.x, A.y, 152, 9, 16);
const SMALL_PETAL = scallopPath(B.x, B.y, 58, 10, 0.8, 0);
const SMALL_WAVE = wavyPath(B.x, B.y, 80, 5, 12);
const SMALL_DOTS = ringPoints(B.x, B.y, 100, 24);
const TINY_SCALLOP = scallopPath(214, 272, 20, 9, 0.62);

type Palette = "orange-lead" | "blue-lead";

function ShapeCluster({
  className,
  palette,
}: {
  className: string;
  palette: Palette;
}) {
  const orangeLead = palette === "orange-lead";
  const id = `beShape-${palette}`;

  const lead = orangeLead ? "#E86E0A" : "#049fe7";
  const second = orangeLead ? "#049fe7" : "#E86E0A";
  const leadFill = `url(#${id}-${orangeLead ? "orange" : "blue"})`;
  const secondFill = `url(#${id}-${orangeLead ? "blue" : "orange"})`;

  return (
    <svg
      className={className}
      viewBox="0 0 400 320"
      overflow="visible"
      fill="none"
    >
      <defs>
        <radialGradient id={`${id}-orange`} cx="0.35" cy="0.3" r="0.85">
          <stop offset="0" stopColor="#FF9A3D" />
          <stop offset="0.6" stopColor="#E86E0A" />
          <stop offset="1" stopColor="#B84F00" />
        </radialGradient>
        <radialGradient id={`${id}-blue`} cx="0.35" cy="0.3" r="0.85">
          <stop offset="0" stopColor="#35B8F5" />
          <stop offset="0.6" stopColor="#049fe7" />
          <stop offset="1" stopColor="#0373B0" />
        </radialGradient>
      </defs>

      <style>{`
        .be-spin-a { transform-origin: ${A.x}px ${A.y}px; animation: be-spin 90s linear infinite; }
        .be-spin-a2 { transform-origin: ${A.x}px ${A.y}px; animation: be-spin 120s linear infinite reverse; }
        .be-spin-b { transform-origin: ${B.x}px ${B.y}px; animation: be-spin 70s linear infinite; }
        .be-spin-b2 { transform-origin: ${B.x}px ${B.y}px; animation: be-spin 100s linear infinite reverse; }
        @keyframes be-spin { to { transform: rotate(360deg); } }
        @media (prefers-reduced-motion: reduce) {
          .be-spin-a, .be-spin-a2, .be-spin-b, .be-spin-b2 { animation: none; }
        }
      `}</style>

      {/* Wavy ring around the big circle */}
      <path
        className="be-spin-a2"
        d={BIG_WAVE}
        stroke={second}
        strokeOpacity="0.65"
        strokeWidth="3"
      />

      {/* Big scalloped circle */}
      <path d={BIG_SCALLOP} fill={leadFill} />
      <path
        className="be-spin-a"
        d={BIG_INNER}
        stroke="#061C3C"
        strokeOpacity="0.22"
        strokeWidth="2.5"
      />

      {/* Ring of dots around the small circle */}
      <g className="be-spin-b2" fill={lead} fillOpacity="0.85">
        {SMALL_DOTS.map((p, i) => (
          <circle key={i} cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} r="3.6" />
        ))}
      </g>

      {/* Thin wavy ring + petal-edged circle */}
      <path
        className="be-spin-b"
        d={SMALL_WAVE}
        stroke={lead}
        strokeOpacity="0.5"
        strokeWidth="2"
      />
      <path d={SMALL_PETAL} fill={secondFill} />

      {/* Tiny scalloped accent */}
      <path d={TINY_SCALLOP} fill={lead} fillOpacity="0.95" />
    </svg>
  );
}

function ShapeClusters() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Keeps the centered text legible */}
      <div
        className="
          absolute inset-x-0 top-1/2 -translate-y-1/2
          mx-auto h-64 w-[44rem] rounded-full
          bg-[#061C3C]/85 blur-2xl
        "
      />

      {/* Top-right: orange leads, blue supports */}
      <ShapeCluster
        palette="orange-lead"
        className="
          absolute right-0 top-0 h-auto w-36 opacity-70
          sm:w-48 sm:opacity-100
          lg:w-60
        "
      />

      {/* Bottom-left: blue leads, orange supports (rotated 180°) */}
      <ShapeCluster
        palette="blue-lead"
        className="
          absolute bottom-0 left-0 h-auto w-36 -scale-100 opacity-70
          sm:w-48 sm:opacity-100
          lg:w-60
        "
      />
    </div>
  );
}

export default function UniversalHero({
  title,
  subtitle,
  eyebrow = "BlackEyes Security",
  primaryButton = {
    text: "Our Services",
    href: "/services",
    icon: ArrowRight,
  },
  secondaryButton,
}: PageHeroProps) {
  const words = title.trim().split(/\s+/).filter(Boolean);

  const lastWord = words.length ? words[words.length - 1] : null;
  const leadingWords = words.slice(0, -1).join(" ");

  const PrimaryIcon = primaryButton?.icon ?? ArrowRight;
  const SecondaryIcon = secondaryButton?.icon;

  return (
    <section
      aria-label="Page header"
      className="
        relative isolate w-full overflow-hidden
        bg-[#061C3C]
        py-10 sm:py-12 lg:py-14
      "
    >
      <ShapeClusters />

      <div
        className="
          relative z-10 mx-auto flex w-full
          max-w-[1440px] flex-col items-center
          px-5 text-center
          sm:px-8 lg:px-12 xl:px-16
        "
      >
        <span
          className="
            inline-flex items-center gap-2
            rounded-full border border-white/30
            bg-white/10 px-4 py-1.5
            text-[11px] font-semibold uppercase
            tracking-[0.16em] text-white
            backdrop-blur-xs
            sm:text-xs
          "
        >
          <span className="size-1.5 rounded-full bg-[#E86E0A]" />
          {eyebrow}
        </span>

        <h1
          className="
            mt-4 max-w-4xl
            font-display text-4xl font-bold
            leading-[1.12] tracking-tight
            text-white
            sm:text-5xl lg:text-6xl
          "
        >
          {leadingWords}
          {lastWord && (
            <>
              {" "}
              <span className="text-[#E86E0A]">{lastWord}</span>
            </>
          )}
        </h1>

        <p
          className="
            mt-3 max-w-2xl
            text-sm leading-relaxed
            text-white/80
            sm:text-base lg:text-lg
          "
        >
          {subtitle}
        </p>

        {(primaryButton || secondaryButton) && (
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {primaryButton && (
              <Link
                href={primaryButton.href}
                className="
                  group/cta inline-flex h-11
                  items-center justify-center gap-2
                  rounded-full bg-[#E86E0A]
                  px-6 text-sm font-semibold
                  text-white
                  shadow-[0_8px_22px_-7px_rgba(232,110,10,0.65)]
                  transition-all duration-300
                  hover:-translate-y-0.5
                  hover:brightness-110
                  active:translate-y-0
                "
              >
                <span>{primaryButton.text}</span>
                <PrimaryIcon
                  className="
                    size-4 transition-transform
                    duration-300
                    group-hover/cta:translate-x-1
                  "
                  aria-hidden="true"
                />
              </Link>
            )}

            {secondaryButton && (
              <Link
                href={secondaryButton.href}
                className="
                  group/sec inline-flex h-11
                  items-center justify-center gap-2
                  rounded-full border border-white/35
                  bg-transparent px-6
                  text-sm font-semibold text-white
                  transition-all duration-300
                  hover:-translate-y-0.5
                  hover:border-[#E86E0A]
                  hover:bg-white/10
                  active:translate-y-0
                "
              >
                {SecondaryIcon && (
                  <SecondaryIcon
                    className="
                      size-4 text-[#E86E0A]
                      transition-transform
                      group-hover/sec:scale-110
                    "
                    aria-hidden="true"
                  />
                )}
                <span>{secondaryButton.text}</span>
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}