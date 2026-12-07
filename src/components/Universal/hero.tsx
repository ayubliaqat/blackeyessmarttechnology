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

type Palette = "orange-lead" | "blue-lead";

function RibbonBannerCluster({
  className,
  palette,
}: {
  className: string;
  palette: Palette;
}) {
  const orangeLead = palette === "orange-lead";
  const id = `beRibbon-${palette}`;

  const primary = orangeLead ? "#E86E0A" : "#049fe7";
  const secondary = orangeLead ? "#049fe7" : "#E86E0A";
  const accent = orangeLead ? "#1095C0" : "#FF8A2B";

  return (
    <svg
      className={className}
      viewBox="0 0 480 300"
      overflow="visible"
      fill="none"
    >
      <defs>
        <linearGradient id={`${id}-grad1`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={primary} stopOpacity="0.62" />
          <stop offset="55%" stopColor={primary} stopOpacity="0.28" />
          <stop offset="100%" stopColor={primary} stopOpacity="0.04" />
        </linearGradient>

        <linearGradient id={`${id}-grad2`} x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={secondary} stopOpacity="0.55" />
          <stop offset="60%" stopColor={secondary} stopOpacity="0.22" />
          <stop offset="100%" stopColor={secondary} stopOpacity="0.03" />
        </linearGradient>

        <linearGradient id={`${id}-grad3`} x1="100%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.48" />
          <stop offset="100%" stopColor={accent} stopOpacity="0.06" />
        </linearGradient>
      </defs>

      {/* Outer wide rounded angled banner plane */}
      <path
        d="M 110 -24 L 510 -24 L 510 225 Q 510 255 480 255 L 312 255 Q 282 255 262 230 L 95 24 Q 72 -4 110 -24 Z"
        fill={`url(#${id}-grad1)`}
      />

      {/* Mid overlapping rounded diagonal ribbon in contrasting color */}
      <path
        d="M 195 -16 L 505 -16 L 505 152 Q 505 178 478 178 L 352 178 Q 326 178 308 156 L 178 10 Q 160 -10 195 -16 Z"
        fill={`url(#${id}-grad2)`}
      />

      {/* Inner bright angled facet */}
      <path
        d="M 285 -10 L 502 -10 L 502 88 Q 502 110 478 110 L 408 110 Q 386 110 370 92 L 270 12 Q 256 -4 285 -10 Z"
        fill={`url(#${id}-grad3)`}
      />

      {/* Primary crisp rounded ribbon outline */}
      <path
        d="M 142 -16 L 494 -16 L 494 196 Q 494 222 468 222 L 328 222 Q 302 222 284 198 L 128 8 Q 112 -10 142 -16 Z"
        stroke={primary}
        strokeOpacity="0.72"
        strokeWidth="1.75"
      />

      {/* Secondary offset outline curve for layered depth */}
      <path
        d="M 218 -12 L 490 -12 L 490 132 Q 490 154 466 154 L 366 154 Q 344 154 328 134 L 204 6 Q 190 -8 218 -12 Z"
        stroke={secondary}
        strokeOpacity="0.65"
        strokeWidth="1.4"
      />

      {/* Accent trim lines along the lower edge */}
      <line
        x1="245"
        y1="268"
        x2="486"
        y2="268"
        stroke={secondary}
        strokeOpacity="0.55"
        strokeWidth="1.5"
      />
      <line
        x1="315"
        y1="278"
        x2="486"
        y2="278"
        stroke={primary}
        strokeOpacity="0.45"
        strokeWidth="1.25"
      />
    </svg>
  );
}

function BannerShapes() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden overflow-hidden sm:block"
      style={{ contain: "layout style" }}
    >
      {/* Keeps centered text crisp and legible on sm+ */}
      <div
        className="
          absolute inset-x-0 top-1/2 hidden h-56 w-[44rem]
          -translate-y-1/2 rounded-full bg-[#061C3C]/85
          blur-2xl sm:mx-auto sm:block
        "
      />

      {/* Top-right: orange leads, blue & cyan layers */}
      <RibbonBannerCluster
        palette="orange-lead"
        className="
          absolute right-0 top-0 h-auto
          w-64 opacity-100 lg:w-80
        "
      />

      {/* Bottom-left: blue leads, orange & warm amber layers */}
      <RibbonBannerCluster
        palette="blue-lead"
        className="
          absolute bottom-0 left-0 h-auto
          w-64 -scale-100 opacity-100 lg:w-80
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
        relative isolate flex min-h-[280px] w-full
        items-center overflow-hidden
        bg-[#061C3C]
        py-12 sm:min-h-[360px] sm:py-12 lg:min-h-[420px] lg:py-14
      "
    >
      <BannerShapes />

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
            rounded-full border border-[#049fe7]/45
            bg-[#061C3C] px-4 py-1.5
            text-[11px] font-semibold uppercase
            tracking-[0.16em] text-white
            sm:border-white/30 sm:bg-white/10 sm:backdrop-blur-xs
            sm:text-xs
          "
        >
          <span className="size-1.5 rounded-full bg-[#E86E0A]" />
          {eyebrow}
        </span>

        <h1
          className="
            mt-4 max-w-4xl
            font-display text-3xl font-bold
            leading-[1.15] tracking-tight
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
            text-white/85
            sm:text-[15px]
          "
        >
          {subtitle}
        </p>

        {(primaryButton || secondaryButton) && (
          <div className="mt-6 flex w-full max-w-sm flex-col items-stretch gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:justify-center">
            {primaryButton && (
              <Link
                href={primaryButton.href}
                className="
                  group/cta inline-flex h-11
                  w-full items-center justify-center gap-2
                  rounded-full bg-[#E86E0A]
                  px-6 text-sm font-semibold
                  text-white
                  shadow-[0_8px_22px_-7px_rgba(232,110,10,0.65)]
                  transition-all duration-300
                  hover:-translate-y-0.5
                  hover:brightness-110
                  active:translate-y-0
                  sm:w-auto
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
                  w-full items-center justify-center gap-2
                  rounded-full border border-[#049fe7]/50
                  bg-transparent px-6
                  text-sm font-semibold text-white
                  transition-all duration-300
                  hover:-translate-y-0.5
                  hover:border-[#E86E0A]
                  hover:bg-white/10
                  active:translate-y-0
                  sm:w-auto sm:border-white/35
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