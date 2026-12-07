"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Target, Compass } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function MissionVision() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = rootRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".mv-reveal",
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.35,
            ease: "power2.out",
            stagger: 0.06,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: section,
              start: "top 92%",
              once: true,
            },
          },
        );
      });

      const rafId = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });

      return () => {
        cancelAnimationFrame(rafId);
        mm.revert();
      };
    },
    { scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      id="mission-vision"
      aria-label="Our Mission and Vision"
      className="relative w-full overflow-hidden bg-white py-12 text-[#061C3C] sm:py-16 lg:py-20"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1140px] px-5 sm:px-8 lg:px-12">
        {/* Top Main Two-Color H2 Heading */}
        <div className="mv-reveal mx-auto mb-10 max-w-2xl text-center lg:mb-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#049fe7]/35 bg-[#049fe7]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#061C3C]">
            <span className="size-1.5 rounded-full bg-[#E86E0A]" />
            Purpose &amp; Outlook
          </span>

          <h2 className="mt-3 font-display text-[1.85rem] font-bold leading-[1.15] tracking-[-0.02em] text-[#061C3C] sm:text-[2.25rem] lg:text-[2.5rem]">
            Our <span className="text-[#E86E0A]">Core</span>{" "}
            <span className="text-[#049fe7]">Direction</span>
          </h2>

          <p className="mx-auto mt-3 max-w-[54ch] text-[13px] leading-[1.75] text-[#061C3C]/80 sm:text-[14px]">
            Clear commitments guiding how we engineer, deploy, and support
            intelligent security and automation systems.
          </p>
        </div>

        {/* Same-Row Two Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {/* Card 1: Our Mission */}
          <article className="mv-reveal group relative flex h-full min-h-[340px] flex-col justify-between overflow-hidden rounded-tl-[36px] rounded-br-[36px] border border-[#049fe7]/40 bg-white p-6 text-[#061C3C] shadow-[10px_12px_28px_rgba(6,28,60,0.12),-8px_-8px_20px_rgba(255,255,255,0.95)] transition-all duration-300 hover:-translate-y-1 hover:border-[#049fe7] hover:shadow-[14px_18px_36px_rgba(4,159,231,0.2)] sm:min-h-[360px] sm:p-8">
            <svg
              aria-hidden="true"
              viewBox="0 0 160 120"
              fill="none"
              className="pointer-events-none absolute -right-1 -top-1 h-24 w-32 transition-transform duration-300 group-hover:scale-105"
            >
              <path
                d="M 32 0 L 160 0 L 160 96 Q 160 112 144 112 L 106 112 Q 92 112 82 100 L 22 18 Q 14 6 32 0 Z"
                fill="#049fe7"
                fillOpacity="0.9"
              />
              <path
                d="M 74 0 L 160 0 L 160 56 Q 160 68 148 68 L 122 68 Q 112 68 105 60 L 62 12 Q 56 4 74 0 Z"
                fill="#E86E0A"
                fillOpacity="0.92"
              />
            </svg>

            <svg
              aria-hidden="true"
              viewBox="0 0 160 120"
              fill="none"
              className="pointer-events-none absolute -bottom-1 -left-1 h-24 w-32 transition-transform duration-300 group-hover:scale-105"
            >
              <path
                d="M 0 24 L 0 120 L 128 120 Q 146 114 138 102 L 78 20 Q 68 8 54 8 L 16 8 Q 0 8 0 24 Z"
                fill="#049fe7"
                fillOpacity="0.88"
              />
              <path
                d="M 0 64 L 0 120 L 86 120 Q 98 116 92 106 L 54 56 Q 48 48 38 48 L 12 48 Q 0 48 0 64 Z"
                fill="#E86E0A"
                fillOpacity="0.9"
              />
            </svg>

            <div className="relative z-10 flex h-full flex-col justify-between pb-10 pl-4 pr-6 sm:pb-12 sm:pl-6 sm:pr-8">
              <div>
                <div className="mb-5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-tl-2xl rounded-br-2xl border border-[#049fe7]/40 bg-[#049fe7] text-white shadow-[0_8px_18px_-6px_rgba(4,159,231,0.55)] transition-transform duration-300 group-hover:scale-105">
                      <Target className="size-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-xl font-semibold tracking-tight text-[#061C3C] sm:text-2xl">
                      Our <span className="text-[#049fe7]">Mission</span>
                    </h3>
                  </div>

                  <span
                    aria-hidden="true"
                    className="font-display text-2xl font-bold text-[#061C3C]/15"
                  >
                    01
                  </span>
                </div>

                <div className="flex flex-col gap-3 border-t border-[#061C3C]/12 pt-4 text-[13px] leading-[1.75] text-[#061C3C]/80 sm:text-[14px]">
                  <p>
                    To deliver dependable electronic security, high-definition
                    surveillance, access control, networking, fire alarm,
                    intercom, sound, and smart automation infrastructure for
                    homes, offices, and commercial spaces.
                  </p>
                  <p>
                    Every installation is backed by disciplined site planning,
                    clean hardware calibration, and responsive technical support
                    from survey to handover.
                  </p>
                </div>
              </div>
            </div>
          </article>

          {/* Card 2: Our Vision — Blue Heading Highlight & Blue Icon */}
          <article className="mv-reveal group relative flex h-full min-h-[340px] flex-col justify-between overflow-hidden rounded-tl-[36px] rounded-br-[36px] border border-[#049fe7]/40 bg-white p-6 text-[#061C3C] shadow-[10px_12px_28px_rgba(6,28,60,0.12),-8px_-8px_20px_rgba(255,255,255,0.95)] transition-all duration-300 hover:-translate-y-1 hover:border-[#049fe7] hover:shadow-[14px_18px_36px_rgba(4,159,231,0.2)] sm:min-h-[360px] sm:p-8">
            <svg
              aria-hidden="true"
              viewBox="0 0 160 120"
              fill="none"
              className="pointer-events-none absolute -right-1 -top-1 h-24 w-32 transition-transform duration-300 group-hover:scale-105"
            >
              <path
                d="M 32 0 L 160 0 L 160 96 Q 160 112 144 112 L 106 112 Q 92 112 82 100 L 22 18 Q 14 6 32 0 Z"
                fill="#E86E0A"
                fillOpacity="0.92"
              />
              <path
                d="M 74 0 L 160 0 L 160 56 Q 160 68 148 68 L 122 68 Q 112 68 105 60 L 62 12 Q 56 4 74 0 Z"
                fill="#049fe7"
                fillOpacity="0.9"
              />
            </svg>

            <svg
              aria-hidden="true"
              viewBox="0 0 160 120"
              fill="none"
              className="pointer-events-none absolute -bottom-1 -left-1 h-24 w-32 transition-transform duration-300 group-hover:scale-105"
            >
              <path
                d="M 0 24 L 0 120 L 128 120 Q 146 114 138 102 L 78 20 Q 68 8 54 8 L 16 8 Q 0 8 0 24 Z"
                fill="#E86E0A"
                fillOpacity="0.9"
              />
              <path
                d="M 0 64 L 0 120 L 86 120 Q 98 116 92 106 L 54 56 Q 48 48 38 48 L 12 48 Q 0 48 0 64 Z"
                fill="#049fe7"
                fillOpacity="0.88"
              />
            </svg>

            <div className="relative z-10 flex h-full flex-col justify-between pb-10 pl-4 pr-6 sm:pb-12 sm:pl-6 sm:pr-8">
              <div>
                <div className="mb-5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-tl-2xl rounded-br-2xl border border-[#049fe7]/40 bg-[#049fe7] text-white shadow-[0_8px_18px_-6px_rgba(4,159,231,0.55)] transition-transform duration-300 group-hover:scale-105">
                      <Compass className="size-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-xl font-semibold tracking-tight text-[#061C3C] sm:text-2xl">
                      Our <span className="text-[#049fe7]">Vision</span>
                    </h3>
                  </div>

                  <span
                    aria-hidden="true"
                    className="font-display text-2xl font-bold text-[#049fe7]/25"
                  >
                    02
                  </span>
                </div>

                <div className="flex flex-col gap-3 border-t border-[#049fe7]/20 pt-4 text-[13px] leading-[1.75] text-[#061C3C]/80 sm:text-[14px]">
                  <p>
                    To be the most trusted technology partner for intelligent
                    security and connected building systems, uniting smart
                    hardware with clear, dependable monitoring.
                  </p>
                  <p>
                    We aim to set a lasting benchmark for engineering quality,
                    scalability, and ongoing partnership as modern spaces evolve.
                  </p>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}