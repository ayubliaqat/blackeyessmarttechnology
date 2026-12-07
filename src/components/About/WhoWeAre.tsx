"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ==========================================================================
   About page, section 1: Who we are
   Flow: editorial split (text left, animated "eye" right).
   ========================================================================== */

const HEADING = "Who we are";

/* Pre-computed geometry for the eye (deterministic, safe for SSR) */
const point = (r: number, a: number) => ({
  x: +(200 + r * Math.cos(a)).toFixed(2),
  y: +(200 + r * Math.sin(a)).toFixed(2),
});

const TICKS = Array.from({ length: 72 }, (_, i) => {
  const a = (i / 72) * Math.PI * 2;
  const long = i % 6 === 0;
  const from = point(long ? 156 : 166, a);
  const to = point(176, a);
  return { x1: from.x, y1: from.y, x2: to.x, y2: to.y, long };
});

const FIBERS = Array.from({ length: 36 }, (_, i) => {
  const a = (i / 36) * Math.PI * 2;
  const from = point(50, a);
  const to = point(96, a);
  return { x1: from.x, y1: from.y, x2: to.x, y2: to.y };
});

export default function WhoWeAre() {
  const sectionRef = useRef<HTMLElement>(null);
  const eyeRef = useRef<SVGSVGElement>(null);
  const pupilRef = useRef<SVGGElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const eye = eyeRef.current;
      const pupil = pupilRef.current;
      if (!section || !eye || !pupil) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* ---------- Starting states ---------- */
        const draw = gsap.utils.toArray<SVGGeometryElement>(".eye-draw");
        draw.forEach((el) => {
          const length = el.getTotalLength();
          gsap.set(el, { strokeDasharray: length, strokeDashoffset: length });
        });

        const fades = [
          ".eye-ring-outer",
          ".eye-ticks",
          ".eye-fibers",
          ".eye-scan",
          ".eye-glow",
          ".eye-hud",
        ];
        gsap.set(fades, { opacity: 0 });
        gsap.set(".eye-pupil-scale", { scale: 0, svgOrigin: "200 200" });

        /* ---------- Scroll-in sequence (plays once) ---------- */
        gsap
          .timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: {
              trigger: ".who-grid",
              start: "top 88%",
              once: true,
            },
          })
          .from(
            ".who-word",
            {
              yPercent: 110,
              opacity: 0,
              rotateX: -25,
              duration: 0.75,
              ease: "power4.out",
              stagger: 0.06,
            },
            0.1,
          )
          .from(
            ".who-p",
            {
              y: 18,
              opacity: 0,
              filter: "blur(6px)",
              duration: 0.8,
              stagger: 0.12,
              clearProps: "filter",
            },
            0.45,
          )
          .to(
            draw,
            {
              strokeDashoffset: 0,
              duration: 1.2,
              stagger: 0.1,
              ease: "power2.inOut",
            },
            0.25,
          )
          .to(fades, { opacity: 1, duration: 0.85, stagger: 0.1 }, 0.65)
          .to(
            ".eye-pupil-scale",
            { scale: 1, duration: 0.85, ease: "back.out(1.8)" },
            1.05,
          );

        /* ---------- Idle motion ---------- */
        gsap.to(".eye-ring-outer", {
          rotation: 360,
          svgOrigin: "200 200",
          duration: 70,
          repeat: -1,
          ease: "none",
        });
        gsap.to(".eye-ticks", {
          rotation: -360,
          svgOrigin: "200 200",
          duration: 90,
          repeat: -1,
          ease: "none",
        });
        gsap.to(".eye-fibers", {
          rotation: 360,
          svgOrigin: "200 200",
          duration: 120,
          repeat: -1,
          ease: "none",
        });
        gsap.to(".eye-scan", {
          rotation: 360,
          svgOrigin: "200 200",
          duration: 8,
          repeat: -1,
          ease: "none",
        });
        gsap.to(".eye-rec", {
          opacity: 0.2,
          duration: 0.7,
          repeat: -1,
          yoyo: true,
          ease: "steps(1)",
        });

        // The eye blinks now and then
        const blink = gsap
          .timeline({ repeat: -1, repeatDelay: 4, delay: 5 })
          .to(".eye-pupil-scale", {
            scaleY: 0.08,
            duration: 0.09,
            yoyo: true,
            repeat: 1,
            ease: "power1.inOut",
          });

        /* ---------- The pupil follows the cursor ---------- */
        const moveX = gsap.quickTo(pupil, "x", {
          duration: 0.6,
          ease: "power3.out",
        });
        const moveY = gsap.quickTo(pupil, "y", {
          duration: 0.6,
          ease: "power3.out",
        });

        const onMove = (event: PointerEvent) => {
          const rect = eye.getBoundingClientRect();
          const dx = event.clientX - (rect.left + rect.width / 2);
          const dy = event.clientY - (rect.top + rect.height / 2);
          const dist = Math.hypot(dx, dy) || 1;
          const reach = Math.min(dist / 400, 1) * 24;
          moveX((dx / dist) * reach);
          moveY((dy / dist) * reach);
        };

        const canHover = window.matchMedia("(hover: hover)").matches;
        let wander: gsap.core.Timeline | null = null;

        if (canHover) {
          window.addEventListener("pointermove", onMove, { passive: true });
        } else {
          wander = gsap
            .timeline({ repeat: -1, defaults: { ease: "sine.inOut" } })
            .to(pupil, { x: -14, y: 6, duration: 1.6 })
            .to(pupil, { x: 12, y: -8, duration: 1.8 })
            .to(pupil, { x: 0, y: 0, duration: 1.2 });
        }

        /* ---------- The eye floats gently up and down ---------- */
        gsap.to(".who-eye-float", {
          y: -8,
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        /* ---------- Gentle parallax on the eye and glow ---------- */
        gsap.fromTo(
          ".who-eye-wrap",
          { yPercent: 3 },
          {
            yPercent: -3,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          },
        );

        gsap.to(".who-orb", {
          yPercent: 20,
          xPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });

        return () => {
          window.removeEventListener("pointermove", onMove);
          blink.kill();
          wander?.kill();
        };
      });

      const rafId = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });

      return () => {
        cancelAnimationFrame(rafId);
        mm.revert();
      };
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="who-we-are"
      aria-label="Who we are"
      className="section who-sec relative overflow-x-clip bg-white text-[#061C3C]"
    >
      <style>{`
        .who-sec {
          --who-blue: #049fe7;
          --who-cyan: #1095C0;
          --who-orange: #E86E0A;
          --who-midnight: #061C3C;
        }

        .who-sec .who-head,
        .who-sec .who-head h2 {
          margin-top: 0;
        }

        .who-sec .who-head {
          margin-bottom: 24px;
        }

        @media (min-width: 768px) {
          .who-sec .who-head {
            margin-bottom: 32px;
          }
        }

        @media (min-width: 1024px) {
          .who-sec .who-head {
            margin-bottom: 40px;
          }
        }

        .section.who-sec {
          padding-top: 2.25rem;
          padding-bottom: 2.75rem;
        }

        @media (min-width: 640px) {
          .section.who-sec {
            padding-top: 2.5rem;
            padding-bottom: 3.25rem;
          }
        }

        @media (min-width: 1024px) {
          .section.who-sec {
            padding-top: 3rem;
            padding-bottom: 3.75rem;
          }
        }

        @keyframes who-pulse-ring {
          0%, 100% { opacity: 0.35; transform: scale(0.98); }
          50% { opacity: 0.7; transform: scale(1.02); }
        }

        .eye-glow-ring {
          animation: who-pulse-ring 5s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .eye-glow-ring {
            animation: none;
          }
        }
      `}</style>

      {/* Top-left corner shape: orange + electric blue arc & geometric corner */}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 220"
        fill="none"
        className="pointer-events-none absolute -left-8 -top-8 h-28 w-28 sm:h-44 sm:w-44"
      >
        <path
          d="M 0 0 L 170 0 C 110 16, 62 64, 46 124 L 0 170 Z"
          fill="#E86E0A"
          fillOpacity="0.12"
        />
        <path
          d="M 18 118 A 100 100 0 0 1 118 18"
          stroke="#E86E0A"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="118" cy="18" r="5" fill="#E86E0A" />
        <circle
          cx="34"
          cy="34"
          r="14"
          stroke="#049fe7"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
      </svg>

      {/* Bottom-right corner shape: electric blue + orange arc & geometric corner */}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 220"
        fill="none"
        className="pointer-events-none absolute -bottom-8 -right-8 h-28 w-28 sm:h-44 sm:w-44"
      >
        <path
          d="M 220 220 L 50 220 C 110 204, 158 156, 174 96 L 220 50 Z"
          fill="#049fe7"
          fillOpacity="0.12"
        />
        <path
          d="M 202 102 A 100 100 0 0 1 102 202"
          stroke="#049fe7"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="102" cy="202" r="5" fill="#049fe7" />
        <circle
          cx="186"
          cy="186"
          r="14"
          stroke="#E86E0A"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
      </svg>

      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="who-orb pointer-events-none absolute -left-24 top-8 size-64 rounded-full opacity-55 blur-3xl sm:-left-32 sm:size-[360px]"
        style={{
          background:
            "radial-gradient(circle, rgba(232, 110, 10, 0.14) 0%, rgba(4, 159, 231, 0.1) 55%, transparent 75%)",
        }}
      />

      <div className="container-x relative">
        {/* ---------- Text left, compact visual viewport right ---------- */}
        <div className="who-grid mx-auto grid max-w-[980px] grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_320px] lg:gap-12">
          <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:items-start lg:text-left">
            <span className="mb-2.5 inline-flex w-fit items-center gap-2 rounded-full border border-[#049fe7]/35 bg-[#049fe7]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#061C3C]">
              <span className="size-1.5 rounded-full bg-[#E86E0A]" />
              About BlackEyes
            </span>

            <h2
              aria-label={HEADING}
              className="font-display text-[1.75rem] font-semibold leading-[1.15] tracking-[-0.02em] sm:text-[2.1rem] lg:text-[2.35rem]"
              style={{ color: "#061C3C", marginBottom: "1rem" }}
            >
              {HEADING.split(" ").map((word, index) => (
                <span
                  key={word + index}
                  aria-hidden="true"
                  className="mr-[0.22em] inline-block overflow-hidden align-bottom"
                >
                  <span
                    className={`who-word inline-block ${
                      index === HEADING.split(" ").length - 1
                        ? "text-[#E86E0A]"
                        : "text-[#061C3C]"
                    }`}
                  >
                    {word}
                  </span>
                </span>
              ))}
            </h2>

            <div
              className="max-w-[54ch] text-[14px] leading-[1.75] text-[#061C3C]/80"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
              }}
            >
              <p className="who-p">
                BlackEyes Smart Technology designs, installs and supports CCTV,
                access control, networking, fire alarm, intercom, sound and
                home automation.
              </p>
              <p className="who-p">
                Every system is planned to work together, with one accountable
                team from the first site visit to long after handover.
              </p>
              <p className="who-p">
                From homes to offices and commercial buildings, we stay
                available well beyond the day the installation is finished.
              </p>
            </div>
          </div>

          {/* Compact Animated Viewport Card */}
          <div className="who-eye-wrap relative order-1 mx-auto w-full max-w-[235px] sm:max-w-[280px] lg:order-2 lg:mx-0 lg:max-w-[320px]">
            {/* Corner shape accents around the card */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-2 -top-2 h-10 w-10 rounded-tl-[20px] border-l-[3px] border-t-[3px] border-[#E86E0A] sm:-left-2.5 sm:-top-2.5 sm:h-12 sm:w-12 sm:rounded-tl-[24px]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2 -right-2 h-10 w-10 rounded-br-[20px] border-b-[3px] border-r-[3px] border-[#049fe7] sm:-bottom-2.5 sm:-right-2.5 sm:h-12 sm:w-12 sm:rounded-br-[24px]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-1.5 -top-1.5 size-3 rounded-full border-2 border-[#049fe7] bg-white sm:size-3.5"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-1.5 -left-1.5 size-3 rounded-full border-2 border-[#E86E0A] bg-white sm:size-3.5"
            />

            <div className="who-eye-float relative overflow-hidden rounded-tl-[24px] rounded-br-[24px] border border-[#049fe7]/25 bg-white p-3.5 shadow-[0_14px_34px_-12px_rgba(6,28,60,0.16)] sm:p-5">
              <div
                aria-hidden="true"
                className="eye-glow eye-glow-ring pointer-events-none absolute inset-[12%] rounded-full blur-2xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(4, 159, 231, 0.22) 0%, rgba(232, 110, 10, 0.1) 60%, transparent 80%)",
                }}
              />

              <svg
                ref={eyeRef}
                viewBox="0 0 400 400"
                fill="none"
                aria-hidden="true"
                className="relative block h-auto w-full"
              >
                <defs>
                  <radialGradient id="whoIris" cx="50%" cy="50%" r="50%">
                    <stop offset="28%" stopColor="#1095C0" stopOpacity="0.1" />
                    <stop offset="75%" stopColor="#049fe7" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#049fe7" stopOpacity="0.52" />
                  </radialGradient>
                  <linearGradient
                    id="whoSweep"
                    gradientUnits="userSpaceOnUse"
                    x1="200"
                    y1="200"
                    x2="348"
                    y2="200"
                  >
                    <stop offset="0%" stopColor="#049fe7" stopOpacity="0" />
                    <stop offset="100%" stopColor="#1095C0" stopOpacity="0.34" />
                  </linearGradient>
                  <filter
                    id="whoBlur"
                    x="-50%"
                    y="-50%"
                    width="200%"
                    height="200%"
                  >
                    <feGaussianBlur stdDeviation="5" />
                  </filter>
                </defs>

                {/* Viewfinder tech frame corners */}
                <g
                  stroke="#049fe7"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  opacity="0.9"
                >
                  <path className="eye-draw" d="M24 64 V24 H64" />
                  <path className="eye-draw" d="M336 24 H376 V64" />
                  <path className="eye-draw" d="M376 336 V376 H336" />
                  <path className="eye-draw" d="M64 376 H24 V336" />
                </g>

                {/* Center Targeting Crosshairs */}
                <g
                  stroke="#1095C0"
                  strokeWidth="1"
                  strokeOpacity="0.35"
                >
                  <line
                    x1="200"
                    y1="24"
                    x2="200"
                    y2="70"
                    strokeDasharray="3 3"
                  />
                  <line
                    x1="200"
                    y1="330"
                    x2="200"
                    y2="376"
                    strokeDasharray="3 3"
                  />
                  <line
                    x1="24"
                    y1="200"
                    x2="70"
                    y2="200"
                    strokeDasharray="3 3"
                  />
                  <line
                    x1="330"
                    y1="200"
                    x2="376"
                    y2="200"
                    strokeDasharray="3 3"
                  />
                </g>

                {/* REC active status dot */}
                <circle
                  className="eye-rec"
                  cx="44"
                  cy="44"
                  r="4.5"
                  fill="#E86E0A"
                />

                {/* Enhanced Command HUD labels */}
                <g
                  className="eye-hud"
                  fontSize="10.5"
                  fontWeight="600"
                  letterSpacing="2"
                  style={{
                    fontFamily:
                      "ui-monospace, SFMono-Regular, Menlo, monospace",
                  }}
                >
                  <text x="56" y="48" fill="#E86E0A">
                    REC ● LIVE
                  </text>
                  <text x="372" y="48" textAnchor="end" fill="#061C3C">
                    SYS.01 // 4K
                  </text>
                  <text x="28" y="362" fill="#1095C0">
                    LAT: 31.52° N
                  </text>
                  <text x="372" y="362" textAnchor="end" fill="#049fe7">
                    ENCRYPTED
                  </text>
                </g>

                {/* Outer tech target ring */}
                <g className="eye-ring-outer">
                  <circle
                    cx="200"
                    cy="200"
                    r="180"
                    stroke="#049fe7"
                    strokeOpacity="0.45"
                    strokeDasharray="4 12"
                    strokeWidth="1.2"
                  />
                </g>

                {/* Precision tick ring */}
                <g className="eye-ticks" stroke="#1095C0">
                  {TICKS.map((t, i) => (
                    <line
                      key={i}
                      x1={t.x1}
                      y1={t.y1}
                      x2={t.x2}
                      y2={t.y2}
                      strokeOpacity={t.long ? 0.8 : 0.35}
                      strokeWidth={t.long ? 1.8 : 1}
                    />
                  ))}
                </g>

                {/* Mid engineering ring */}
                <circle
                  className="eye-draw"
                  cx="200"
                  cy="200"
                  r="146"
                  stroke="#049fe7"
                  strokeOpacity="0.6"
                  strokeWidth="1.5"
                />

                {/* Active radar scanning beam arc */}
                <g
                  className="eye-scan"
                  stroke="#049fe7"
                  strokeLinecap="round"
                >
                  <path
                    d="M200 200 L324.6 117.8 A146 146 0 0 1 324.6 282.2 Z"
                    fill="url(#whoSweep)"
                    stroke="none"
                  />
                  <path
                    d="M324.6 117.8 A146 146 0 0 1 324.6 282.2"
                    stroke="#1095C0"
                    strokeWidth="6"
                    strokeOpacity="0.38"
                    filter="url(#whoBlur)"
                  />
                  <path
                    d="M324.6 117.8 A146 146 0 0 1 324.6 282.2"
                    stroke="#049fe7"
                    strokeWidth="2.2"
                    strokeOpacity="0.95"
                  />
                </g>

                {/* Iris ring */}
                <circle
                  className="eye-draw"
                  cx="200"
                  cy="200"
                  r="98"
                  fill="url(#whoIris)"
                  stroke="#049fe7"
                  strokeOpacity="0.8"
                  strokeWidth="1.8"
                />
                <g className="eye-fibers" stroke="#1095C0">
                  {FIBERS.map((f, i) => (
                    <line
                      key={i}
                      x1={f.x1}
                      y1={f.y1}
                      x2={f.x2}
                      y2={f.y2}
                      strokeOpacity="0.45"
                      strokeWidth="1.1"
                    />
                  ))}
                </g>
                <circle
                  className="eye-draw"
                  cx="200"
                  cy="200"
                  r="56"
                  stroke="#E86E0A"
                  strokeOpacity="0.75"
                  strokeWidth="1.2"
                />

                {/* Interactive cursor-tracking pupil */}
                <g ref={pupilRef} className="eye-pupil">
                  <g className="eye-pupil-scale">
                    <circle
                      cx="200"
                      cy="200"
                      r="42"
                      fill="#061C3C"
                      stroke="#E86E0A"
                      strokeWidth="2"
                    />
                    <circle
                      cx="200"
                      cy="200"
                      r="28"
                      fill="#049fe7"
                      fillOpacity="0.22"
                    />
                    {/* Glossy lens reflection flares */}
                    <circle
                      cx="185"
                      cy="184"
                      r="7.5"
                      fill="#FFFFFF"
                      fillOpacity="0.92"
                    />
                    <circle
                      cx="214"
                      cy="215"
                      r="3.5"
                      fill="#FFFFFF"
                      fillOpacity="0.6"
                    />
                  </g>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}