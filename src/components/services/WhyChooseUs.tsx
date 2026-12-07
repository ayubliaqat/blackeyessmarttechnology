
"use client";

import { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Cpu,
  Wrench,
  Headphones,
  Layers,
  CheckCircle2,
  Flame,
  Siren,
  BellRing,
  Zap,
  type LucideIcon,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

export type WhyChooseUsIcon =
  | "shieldCheck"
  | "cpu"
  | "wrench"
  | "headphones"
  | "layers"
  | "checkCircle"
  | "flame"
  | "siren"
  | "bellRing"
  | "zap";

export type WhyChooseUsPoint = {
  icon?: WhyChooseUsIcon;
  label: string;
};

export type WhyChooseUsProps = {
  eyebrow?: string;
  headingPrefix?: string;
  highlight?: string;
  headingSuffix?: string;
  description?: string;
  bullets?: Array<string | WhyChooseUsPoint>;
  image?: string;
  imageAlt?: string;
  badgeText?: string;
  ctaLabel?: string;
  ctaHref?: string;
};

/* -------------------------------------------------------------------------- */
/* Icon Configuration                                                         */
/* -------------------------------------------------------------------------- */

const ICON_MAP: Record<WhyChooseUsIcon, LucideIcon> = {
  shieldCheck: ShieldCheck,
  cpu: Cpu,
  wrench: Wrench,
  headphones: Headphones,
  layers: Layers,
  checkCircle: CheckCircle2,
  flame: Flame,
  siren: Siren,
  bellRing: BellRing,
  zap: Zap,
};

const FALLBACK_ICONS: WhyChooseUsIcon[] = [
  "shieldCheck",
  "cpu",
  "wrench",
  "headphones",
  "layers",
  "checkCircle",
];

/* -------------------------------------------------------------------------- */
/* Default Content                                                            */
/* -------------------------------------------------------------------------- */

const DEFAULT_POINTS: WhyChooseUsPoint[] = [
  { icon: "shieldCheck", label: "Enterprise-grade protection" },
  { icon: "cpu", label: "Unified smart integration" },
  { icon: "wrench", label: "Clean end-to-end setup" },
  { icon: "headphones", label: "24/7 engineering support" },
  { icon: "layers", label: "Tailored to your space" },
  { icon: "checkCircle", label: "Built for long-term uptime" },
];

const CURVE_UNDERLINE_D = "M2 8 C55 2, 165 2, 218 8";

/* -------------------------------------------------------------------------- */
/* Component                                                                  */
/* -------------------------------------------------------------------------- */

export default function WhyChooseUs({
  eyebrow = "Why Choose BlackEyes",
  headingPrefix = "Smart Security and",
  highlight = "Reliable Systems",
  headingSuffix = "in One Place",
  description = "Surveillance, access control, smart automation, and dependable support, engineered together without the guesswork.",
  bullets = DEFAULT_POINTS,
  image = "/images/Modern_Smart_Security.png",
  imageAlt = "Smart security surveillance and protection by BlackEyes",
  badgeText = "24/7 Protection",
  ctaLabel = "Explore Solutions",
  ctaHref = "/services",
}: WhyChooseUsProps) {
  const [imgError, setImgError] = useState(false);
  const headingId = useId();

  /* Normalize both string bullets and custom bullet objects */
  const normalizedBullets = bullets.map((item, index) => {
    const fallbackIcon = FALLBACK_ICONS[index % FALLBACK_ICONS.length];

    if (typeof item === "string") {
      return {
        icon: ICON_MAP[fallbackIcon],
        label: item,
      };
    }

    return {
      icon: ICON_MAP[item.icon ?? fallbackIcon],
      label: item.label,
    };
  });

  return (
    <section
      id="why-choose-us"
      aria-labelledby={headingId}
      className="relative w-full overflow-x-clip bg-bg py-14 md:py-20 lg:py-24"
    >
      {/* Background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-electric/10 blur-2xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-8 h-80 w-80 rounded-full bg-deepcyan/10 blur-2xl"
      />

      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Image */}
          <div className="relative flex items-center justify-center lg:col-span-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-3 -top-3 h-72 w-72 rounded-full bg-electric/15 sm:h-96 sm:w-96"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3 -right-3 h-72 w-72 rounded-full border-2 border-deepcyan/20 bg-softwhite/75 sm:h-96 sm:w-96"
            />

            <div className="relative z-10 aspect-square w-full max-w-[340px] overflow-hidden rounded-full border-4 border-softwhite bg-gradient-to-br from-midnight via-deepcyan to-midnight shadow-[0_24px_60px_-20px_rgba(6,28,60,0.4)] sm:max-w-[430px]">
              {!imgError ? (
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  sizes="(max-width: 640px) 340px, (max-width: 1024px) 430px, 430px"
                  onError={() => setImgError(true)}
                  className="object-cover"
                  priority={false}
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-8 text-center text-softwhite">
                  <div className="flex size-16 items-center justify-center rounded-2xl border border-electric/35 bg-electric/15 text-electric">
                    <ShieldCheck className="size-8" strokeWidth={1.8} />
                  </div>

                  <p className="font-display text-lg font-semibold">
                    BlackEyes Security
                  </p>

                  <p className="max-w-[22ch] text-xs text-softwhite/70">
                    Place your image at{" "}
                    <code className="text-electric">{image}</code>
                  </p>
                </div>
              )}

              {/* Image overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight/55 via-transparent to-transparent"
              />

              {/* Image badge */}
              <span className="absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-pill border border-white/20 bg-midnight/85 px-3.5 py-1 text-[11px] font-medium tracking-wider text-softwhite backdrop-blur-sm">
                {badgeText}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-deepcyan">
              {eyebrow}
            </span>

            <h2
              id={headingId}
              className="mt-2.5 font-display text-[1.85rem] font-semibold leading-[1.15] tracking-[-0.02em] text-midnight sm:text-[2.25rem] lg:text-[2.6rem]"
            >
              {headingPrefix}{" "}
              <span className="relative inline-block text-electric">
                {highlight}

                <svg
                  viewBox="0 0 220 12"
                  fill="none"
                  className="mt-1 h-2.5 w-full text-electric"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d={CURVE_UNDERLINE_D}
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{" "}
              {headingSuffix}
            </h2>

            <p className="mx-auto mt-4 max-w-lg text-[0.95rem] leading-relaxed text-fg-muted md:text-base lg:mx-0">
              {description}
            </p>

            {/* Benefits */}
            <ul className="mx-auto mt-6 grid w-full max-w-lg grid-cols-1 gap-3 text-left sm:grid-cols-2 lg:mx-0">
              {normalizedBullets.map(({ icon: Icon, label }, index) => (
                <li
                  key={`${label}-${index}`}
                  className="group flex items-center gap-3 text-[0.925rem] font-medium text-midnight"
                >
                  <span
                    className="flex size-8 shrink-0 items-center justify-center rounded-full border border-electric/25 bg-electric/10 text-deepcyan transition-colors duration-300 group-hover:bg-electric group-hover:text-softwhite"
                    aria-hidden="true"
                  >
                    <Icon className="size-4" strokeWidth={2} />
                  </span>

                  <span className="leading-snug text-fg-muted transition-colors group-hover:text-midnight">
                    {label}
                  </span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <div className="mt-7 w-full sm:w-auto">
              <Link
                href={ctaHref}
                className="group/cta relative inline-flex h-12 w-full items-center justify-center gap-2.5 overflow-hidden rounded-pill bg-electric px-7 text-sm font-semibold text-softwhite shadow-[0_10px_26px_-8px_rgba(16,149,192,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-deepcyan hover:shadow-[0_16px_32px_-8px_rgba(15,75,115,0.65)] active:translate-y-0 sm:w-auto"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-softwhite/30 to-transparent transition-transform duration-700 ease-out group-hover/cta:translate-x-full"
                />

                <span className="relative z-10">{ctaLabel}</span>

                <ArrowRight
                  className="relative z-10 size-4 transition-transform duration-300 group-hover/cta:translate-x-1.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
