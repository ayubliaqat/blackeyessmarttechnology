"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const HEADING = "Let’s secure what matters to you.";

const WAVE_FILL_D =
  "M 560 0 C 430 42, 430 98, 565 140 C 700 182, 410 225, 430 280 C 450 335, 340 375, 290 420 L 1040 420 L 1040 0 Z";

const WAVE_STROKE_D =
  "M 548 0 C 418 42, 418 98, 553 140 C 688 182, 398 225, 418 280 C 438 335, 328 375, 278 420";

export default function CallToAction() {
  return (
    <section
      id="get-started"
      aria-labelledby="get-started-heading"
      className="relative w-full overflow-x-clip bg-bg pt-0 pb-10 md:pb-14 lg:pb-16"
    >
      <style>{`
        .cta-card {
          position: relative;
          overflow: hidden;
          border: 1px solid rgba(6, 28, 60, 0.1);
          border-radius: 36px 0 36px 0;
          background: #FAF8F5;
          box-shadow: 0 24px 60px -28px rgba(6, 28, 60, 0.2);
        }

        .cta-label {
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        }
      `}</style>

      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="cta-card mx-auto w-full max-w-[1040px]">
          {/* Desktop/tablet wave backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden md:block"
          >
            <svg
              viewBox="0 0 1040 420"
              preserveAspectRatio="none"
              className="h-full w-full"
            >
              <defs>
                <linearGradient
                  id="ctaTrueWaveGrad"
                  x1="15%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#1095C0" />
                  <stop offset="60%" stopColor="#0F4B73" />
                  <stop offset="100%" stopColor="#061C3C" />
                </linearGradient>
              </defs>

              <path d={WAVE_FILL_D} fill="url(#ctaTrueWaveGrad)" />

              <path
                d={WAVE_STROKE_D}
                stroke="#1095C0"
                strokeOpacity="0.45"
                strokeWidth="5"
                fill="none"
              />
            </svg>
          </div>

          <div className="relative z-10 grid items-center gap-8 p-6 sm:p-10 md:grid-cols-[1.15fr_0.85fr] md:gap-10">
            <div className="flex w-full flex-col items-start text-left">
              <div className="mb-3.5 inline-flex items-center gap-2 rounded-pill border border-midnight/20 bg-midnight px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-softwhite md:border-electric/25 md:bg-softwhite md:text-deepcyan">
                <span className="size-1.5 rounded-full bg-orange" />
                <span>Direct Consultation</span>
              </div>

              <h2
                id="get-started-heading"
                aria-label={HEADING}
                className="font-display text-[1.85rem] font-semibold leading-[1.15] tracking-[-0.02em] text-midnight sm:text-[2.25rem] lg:text-[2.5rem]"
                style={{ marginBottom: "0.9rem" }}
              >
                {HEADING.split(" ").map((word, index) => {
                  const isHighlight = index === 1 || index === 2;
                  return (
                    <span
                      key={word + index}
                      aria-hidden="true"
                      className="mr-[0.22em] inline-block align-bottom"
                    >
                      <span
                        className={`inline-block ${
                          isHighlight ? "text-electric" : "text-midnight"
                        }`}
                      >
                        {word}
                      </span>
                    </span>
                  );
                })}
              </h2>

              <p
                className="max-w-[46ch] text-[0.95rem] leading-[1.7] text-fg-muted md:text-base"
                style={{ marginBottom: "1.5rem" }}
              >
                Tell us about your property and we will plan the right system,
                then send you a clear quote.
              </p>

              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
                <Link
                  href="/contact-us"
                  className="group/cta relative inline-flex h-11 w-full items-center justify-center gap-2.5 overflow-hidden rounded-pill bg-electric px-6 text-sm font-semibold text-softwhite shadow-[0_10px_26px_-8px_rgba(16,149,192,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-deepcyan hover:shadow-[0_16px_32px_-8px_rgba(15,75,115,0.65)] active:translate-y-0 sm:w-auto"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-softwhite/30 to-transparent transition-transform duration-700 ease-out group-hover/cta:translate-x-full"
                  />
                  <span className="relative z-10">Get a Quote</span>
                  <ArrowUpRight
                    className="relative z-10 size-4 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  href="/meeting"
                  className="group/sec inline-flex h-11 w-full items-center justify-center gap-2 rounded-pill border border-midnight/15 bg-softwhite px-6 text-sm font-semibold text-midnight transition-all duration-300 hover:-translate-y-0.5 hover:border-electric/50 hover:text-deepcyan active:translate-y-0 sm:w-auto"
                >
                  <span>Book a meeting</span>
                  <ArrowRight
                    className="size-4 transition-transform duration-300 group-hover/sec:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            <div className="w-full rounded-2xl bg-midnight p-5 md:mx-auto md:w-[250px] md:rounded-none md:bg-transparent md:p-0">
              <svg
                viewBox="0 0 240 240"
                fill="none"
                aria-hidden="true"
                className="mx-auto block h-auto w-full max-w-[220px] overflow-visible md:max-w-none"
              >
                <circle
                  cx="120"
                  cy="120"
                  r="100"
                  stroke="#FAF8F5"
                  strokeOpacity="0.55"
                  strokeDasharray="2 9"
                  strokeWidth="1.5"
                />
                <circle
                  cx="120"
                  cy="120"
                  r="70"
                  stroke="#FAF8F5"
                  strokeOpacity="0.4"
                />

                <g stroke="#FAF8F5" strokeOpacity="0.55" strokeDasharray="3 5">
                  <path d="M120 80 L120 40" />
                  <path d="M86 138 L52 160" />
                  <path d="M154 138 L188 160" />
                </g>

                <g transform="translate(120 28)">
                  <circle
                    r="21"
                    fill="#FAF8F5"
                    stroke="#061C3C"
                    strokeWidth="1.5"
                  />
                  <g
                    stroke="#061C3C"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="-10" y="-7" width="20" height="14" rx="2.5" />
                    <path d="M-10 -5 L0 2 L10 -5" />
                  </g>
                </g>

                <g transform="translate(40 168)">
                  <circle
                    r="21"
                    fill="#FAF8F5"
                    stroke="#061C3C"
                    strokeWidth="1.5"
                  />
                  <g
                    stroke="#061C3C"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M-10 -7 H10 a2 2 0 0 1 2 2 V3 a2 2 0 0 1 -2 2 H-1 L-7 10 V5 H-10 a2 2 0 0 1 -2 -2 V-5 a2 2 0 0 1 2 -2 Z" />
                    <path d="M-5 -2 H5 M-5 1 H1" />
                  </g>
                </g>

                <g transform="translate(200 168)">
                  <circle
                    r="21"
                    fill="#FAF8F5"
                    stroke="#061C3C"
                    strokeWidth="1.5"
                  />
                  <g
                    stroke="#061C3C"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M0 -11 C-6 -11 -10 -7 -10 -2 C-10 4 0 12 0 12 C0 12 10 4 10 -2 C10 -7 6 -11 0 -11 Z" />
                    <circle cx="0" cy="-2" r="3.2" />
                  </g>
                </g>

                <g>
                  <circle
                    cx="120"
                    cy="120"
                    r="40"
                    fill="#061C3C"
                    stroke="#FAF8F5"
                    strokeWidth="1.8"
                  />
                  <g transform="translate(120 120) scale(1.6) translate(-12 -12)">
                    <path
                      d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                      stroke="#1095C0"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                </g>

                <text
                  className="cta-label"
                  x="120"
                  y="236"
                  textAnchor="middle"
                  fill="#FAF8F5"
                  fontSize="11"
                  fontWeight="600"
                  letterSpacing="3"
                >
                  LET’S TALK
                </text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}