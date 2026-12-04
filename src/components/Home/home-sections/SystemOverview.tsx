import Link from "next/link";
import { ArrowRight, Check, PlayCircle, ShieldCheck } from "lucide-react";

/* ==========================================================================
   System Overview Section
   ========================================================================== */

const HEADING = "See our systems in action";

const FEATURES = [
  "Crystal-clear high-definition monitoring footage",
  "Robust structured cabling and clean hardware layout",
  "Seamless integration with mobile and remote control apps",
];

export default function SystemOverview() {
  return (
    <section
      id="system-overview"
      aria-labelledby="system-overview-heading"
      className="relative w-full overflow-x-clip bg-bg pt-8 pb-14 md:pt-10 md:pb-20 lg:pt-12 lg:pb-24"
    >
      {/* Subtle architectural edge accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-16 size-80 rounded-full bg-electric/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-12 size-80 rounded-full bg-deepcyan/10 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Section heading */}
        <div className="mx-auto mb-8 flex max-w-[640px] flex-col items-center gap-2.5 text-center lg:mb-12">
          <span className="inline-flex items-center gap-2 rounded-pill border border-electric/25 bg-electric/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-deepcyan">
            <span className="size-1.5 rounded-full bg-orange" />
            System Overview
          </span>

          <h2
            id="system-overview-heading"
            className="font-display text-[1.8rem] font-semibold leading-[1.15] tracking-[-0.02em] text-midnight sm:text-[2.25rem] lg:text-[2.6rem]"
          >
            See our systems in <span className="text-electric">action</span>
          </h2>

          <p className="max-w-[54ch] text-[0.95rem] leading-relaxed text-fg-muted md:text-base">
            Watch how our integrated surveillance workflows and hardware setups
            operate seamlessly in real-world environments.
          </p>
        </div>

        {/* Video and content */}
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Video player stage */}
          <div className="relative lg:col-span-7">
            <div className="group relative overflow-hidden rounded-[0_28px_0_28px] border border-midnight/15 bg-midnight p-2 shadow-[0_24px_60px_-24px_rgba(6,28,60,0.35)] transition-all duration-300 hover:border-electric/45 sm:p-3">
              {/* Top electric accent bar */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[3px] bg-gradient-to-r from-deepcyan via-electric to-orange"
              />

              {/* HUD corner brackets */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-5 top-5 z-20 size-4 border-l-2 border-t-2 border-electric/75"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-5 top-5 z-20 size-4 border-r-2 border-t-2 border-electric/75"
              />

              <div className="overflow-hidden rounded-[0_22px_0_22px] bg-midnight">
                <video
                  className="aspect-video h-full w-full object-cover"
                  controls
                  playsInline
                  poster="/images/video-poster.jpg"
                  preload="metadata"
                >
                  <source src="/videos/blackeyes.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>

              {/* Compact HUD caption strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 px-3 pt-3 pb-1 text-xs text-softwhite/75">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-electric">
                  <PlayCircle className="size-3.5" aria-hidden="true" />
                  Field Walkthrough
                </span>
                <span className="text-[11px] text-softwhite/60">
                  HD Monitoring &amp; Remote Access
                </span>
              </div>
            </div>
          </div>

          {/* Narrative content */}
          <div className="flex flex-col items-start text-left lg:col-span-5">
            {/* Information badge */}
            <div className="inline-flex items-center gap-2 rounded-pill border border-electric/25 bg-electric/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-deepcyan">
              <ShieldCheck className="size-4 text-electric" aria-hidden="true" />
              <span>Live System Demonstration</span>
            </div>

            {/* Content heading */}
            <h3 className="mt-4 font-display text-2xl font-semibold leading-snug tracking-tight text-midnight sm:text-[1.75rem]">
              Engineered for <span className="text-electric">absolute</span>{" "}
              reliability
            </h3>

            <span
              className="my-4 block h-[3px] w-12 rounded-full bg-gradient-to-r from-electric to-deepcyan"
              aria-hidden="true"
            />

            {/* Description */}
            <p className="max-w-[58ch] text-[0.95rem] leading-[1.7] text-fg-muted">
              Every installation we perform follows rigorous standards—from
              clean structured cabling to precise camera positioning and instant
              mobile alerts. Experience firsthand how our technology keeps your
              property fully secured around the clock.
            </p>

            {/* Features */}
            <ul className="mt-6 flex w-full flex-col gap-3.5">
              {FEATURES.map((point) => (
                <li
                  key={point}
                  className="group flex items-start gap-3 text-[0.9rem] font-medium leading-[1.55] text-midnight"
                >
                  <span
                    className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-electric/15 text-deepcyan transition-colors duration-300 group-hover:bg-electric group-hover:text-softwhite"
                    aria-hidden="true"
                  >
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  <span className="text-fg-muted transition-colors group-hover:text-midnight">
                    {point}
                  </span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <div className="mt-7">
              <Link
                href="/consultation"
                className="group/cta relative inline-flex h-11 items-center justify-center gap-2.5 overflow-hidden rounded-pill bg-electric px-6 text-sm font-semibold text-softwhite shadow-[0_10px_26px_-8px_rgba(16,149,192,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-deepcyan hover:shadow-[0_16px_32px_-8px_rgba(15,75,115,0.65)] active:translate-y-0"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-softwhite/30 to-transparent transition-transform duration-700 ease-out group-hover/cta:translate-x-full"
                />
                <span className="relative z-10">Book a Walkthrough</span>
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