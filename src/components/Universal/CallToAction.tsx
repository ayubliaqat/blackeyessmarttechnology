"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const HEADING = "Let’s secure what matters to you.";

export default function CallToAction() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const origin = "120 120";

        const draw = gsap.utils.toArray<SVGGeometryElement>(".cta-draw");
        draw.forEach((el) => {
          const length = el.getTotalLength();
          gsap.set(el, { strokeDasharray: length, strokeDashoffset: length });
        });

        const entrance = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            once: true,
          },
        });

        entrance
          .from(".cta-card", { y: 28, duration: 0.75 }, 0)
          .from(
            ".cta-word",
            {
              yPercent: 100,
              duration: 0.7,
              ease: "power4.out",
              stagger: 0.05,
            },
            0.15,
          )
          .from(".cta-p", { y: 14, duration: 0.65 }, 0.35)
          .from(".cta-btns", { y: 16, duration: 0.65 }, 0.45)
          .to(
            draw,
            {
              strokeDashoffset: 0,
              duration: 0.9,
              stagger: 0.1,
              ease: "power2.inOut",
            },
            0.25,
          )
          .fromTo(
            ".cta-core",
            { scale: 0.75 },
            { scale: 1, duration: 0.65, ease: "back.out(1.7)" },
            0.45,
          )
          .fromTo(
            ".cta-sat",
            { scale: 0.75 },
            {
              scale: 1,
              duration: 0.55,
              stagger: 0.1,
              ease: "back.out(1.8)",
            },
            0.65,
          );

        // Idle motion — pauses automatically when outside the viewport
        const idleTl = gsap.timeline({
          paused: true,
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            onEnter: () => idleTl.play(),
            onEnterBack: () => idleTl.play(),
            onLeave: () => idleTl.pause(),
            onLeaveBack: () => idleTl.pause(),
          },
        });

        idleTl.to(
          ".cta-ring-a",
          {
            rotation: 360,
            svgOrigin: origin,
            duration: 45,
            repeat: -1,
            ease: "none",
          },
          0,
        );

        idleTl.fromTo(
          ".cta-ripple",
          { scale: 1, opacity: 0.65, svgOrigin: origin },
          {
            scale: 2.1,
            opacity: 0,
            svgOrigin: origin,
            duration: 3.6,
            ease: "power1.out",
            repeat: -1,
            stagger: 1.2,
          },
          0.4,
        );

        idleTl.to(
          ".cta-sat-float",
          {
            y: -5,
            duration: 2.2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            stagger: { each: 0.45, from: "start" },
          },
          0,
        );

        idleTl.to(
          ".cta-phone",
          {
            rotation: -12,
            duration: 0.07,
            yoyo: true,
            repeat: 5,
            repeatDelay: 2.5,
            ease: "sine.inOut",
          },
          1,
        );
      });

      // Magnetic buttons (mouse devices only)
      mm.add(
        "(hover: hover) and (prefers-reduced-motion: no-preference)",
        () => {
          const cleanups: Array<() => void> = [];

          gsap.utils.toArray<HTMLElement>(".cta-mag").forEach((el) => {
            const moveX = gsap.quickTo(el, "x", {
              duration: 0.35,
              ease: "power3.out",
            });
            const moveY = gsap.quickTo(el, "y", {
              duration: 0.35,
              ease: "power3.out",
            });

            const onMove = (event: MouseEvent) => {
              const rect = el.getBoundingClientRect();
              moveX((event.clientX - (rect.left + rect.width / 2)) * 0.2);
              moveY((event.clientY - (rect.top + rect.height / 2)) * 0.28);
            };
            const onLeave = () => {
              moveX(0);
              moveY(0);
            };

            el.addEventListener("mousemove", onMove);
            el.addEventListener("mouseleave", onLeave);
            cleanups.push(() => {
              el.removeEventListener("mousemove", onMove);
              el.removeEventListener("mouseleave", onLeave);
            });
          });

          return () => cleanups.forEach((fn) => fn());
        },
      );

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="get-started"
      aria-labelledby="get-started-heading"
      className="relative w-full overflow-x-clip bg-bg pt-8 pb-14 md:pt-10 md:pb-20 lg:pt-12 lg:pb-24"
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
        <div className="cta-card mx-auto max-w-[1040px]">
          {/* True multi-wave electric/deep-cyan backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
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

              <path
                d="
                  M 560 0
                  C 430 42, 430 98, 565 140
                  C 700 182, 410 225, 430 280
                  C 450 335, 340 375, 290 420
                  L 1040 420
                  L 1040 0
                  Z
                "
                fill="url(#ctaTrueWaveGrad)"
              />

              <path
                d="
                  M 548 0
                  C 418 42, 418 98, 553 140
                  C 688 182, 398 225, 418 280
                  C 438 335, 328 375, 278 420
                "
                stroke="#1095C0"
                strokeOpacity="0.45"
                strokeWidth="5"
                fill="none"
              />
            </svg>
          </div>

          <div className="relative z-10 grid items-center gap-8 p-7 sm:p-10 md:grid-cols-[1.15fr_0.85fr] md:gap-10">
            {/* Left content & buttons */}
            <div className="flex flex-col items-start text-left">
              <div className="mb-3.5 inline-flex items-center gap-2 rounded-pill border border-electric/25 bg-softwhite px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-deepcyan">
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
                      className="mr-[0.22em] inline-block overflow-hidden align-bottom"
                    >
                      <span
                        className={`cta-word inline-block ${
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
                className="cta-p max-w-[46ch] text-[0.95rem] leading-[1.75] text-fg-muted md:text-base"
                style={{ marginBottom: "1.75rem" }}
              >
                Tell us about your property and we will plan the right system,
                then send you a clear quote.
              </p>

              <div className="cta-btns flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                <div className="cta-mag">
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
                </div>

                <div className="cta-mag">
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
            </div>

            {/* Right contact graphic */}
            <div className="mx-auto w-[210px] md:w-[250px]">
              <svg
                viewBox="0 0 240 240"
                fill="none"
                aria-hidden="true"
                className="block h-auto w-full overflow-visible"
              >
                <g className="cta-ring-a">
                  <circle
                    cx="120"
                    cy="120"
                    r="100"
                    stroke="#FAF8F5"
                    strokeOpacity="0.55"
                    strokeDasharray="2 9"
                    strokeWidth="1.5"
                  />
                </g>
                <circle
                  className="cta-draw"
                  cx="120"
                  cy="120"
                  r="70"
                  stroke="#FAF8F5"
                  strokeOpacity="0.4"
                />

                {[0, 1, 2].map((i) => (
                  <circle
                    key={i}
                    className="cta-ripple"
                    cx="120"
                    cy="120"
                    r="44"
                    stroke="#FAF8F5"
                    strokeWidth="1.5"
                    opacity="0"
                  />
                ))}

                <g stroke="#FAF8F5" strokeOpacity="0.55" strokeDasharray="3 5">
                  <path className="cta-draw" d="M120 80 L120 40" />
                  <path className="cta-draw" d="M86 138 L52 160" />
                  <path className="cta-draw" d="M154 138 L188 160" />
                </g>

                <g className="cta-sat">
                  <g className="cta-sat-float">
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
                  </g>
                </g>

                <g className="cta-sat">
                  <g className="cta-sat-float">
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
                  </g>
                </g>

                <g className="cta-sat">
                  <g className="cta-sat-float">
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
                  </g>
                </g>

                <g className="cta-core">
                  <circle
                    cx="120"
                    cy="120"
                    r="40"
                    fill="#061C3C"
                    stroke="#FAF8F5"
                    strokeWidth="1.8"
                  />
                  <g transform="translate(120 120) scale(1.6) translate(-12 -12)">
                    <g className="cta-phone">
                      <path
                        d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                        stroke="#1095C0"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </g>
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