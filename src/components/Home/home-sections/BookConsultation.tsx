import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Check,
  FileText,
  Lock,
  Mic,
  PhoneOff,
  ShieldCheck,
  Video,
} from "lucide-react";

const STEPS = [
  { label: "Pick a time", icon: Calendar },
  { label: "Quick 30-minute video call", icon: Video },
  { label: "Get your custom plan & quote", icon: FileText },
];

/* ───────── Call graphic ───────── */

function Person({ expert }: { expert?: boolean }) {
  return (
    <svg
      viewBox="0 0 100 120"
      className="absolute inset-x-0 bottom-0 h-[88%] w-full"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 120c0-28 17-44 38-44s38 16 38 44z"
        fill="currentColor"
        fillOpacity={0.5}
      />
      <circle cx="50" cy="46" r="17" fill="currentColor" fillOpacity={0.9} />
      {expert && (
        <g stroke="currentColor" strokeWidth={2.6} strokeLinecap="round">
          <path d="M29 46a21 21 0 0142 0" />
          <rect
            x="24.5"
            y="42"
            width="6"
            height="13"
            rx="3"
            fill="currentColor"
          />
          <rect
            x="69.5"
            y="42"
            width="6"
            height="13"
            rx="3"
            fill="currentColor"
          />
          <path d="M73 55q0 11-15 12" strokeWidth={2} />
          <circle cx="56" cy="67" r="2.4" fill="currentColor" />
        </g>
      )}
    </svg>
  );
}

function Tile({ expert }: { expert?: boolean }) {
  return (
    <div
      className={`group/tile relative aspect-[5/6] overflow-hidden rounded-tl-2xl rounded-br-2xl bg-gradient-to-b from-deepcyan to-midnight text-electric transition-all duration-300 ${
        expert
          ? "ring-2 ring-electric shadow-[0_12px_28px_-8px_rgba(16,149,192,0.45)]"
          : "ring-1 ring-white/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]"
      }`}
    >
      {/* viewfinder corners */}
      <span className="absolute left-2.5 top-2.5 h-3 w-3 rounded-tl-md border-l-2 border-t-2 border-current opacity-70" />
      <span className="absolute bottom-2.5 right-2.5 h-3 w-3 rounded-br-md border-b-2 border-r-2 border-current opacity-70" />

      {expert && (
        <div className="absolute right-2.5 top-2.5 flex h-4 items-end gap-[3px] text-electric">
          {[40, 100, 65, 85].map((h) => (
            <span
              key={h}
              className="w-[3px] rounded-full bg-current"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      )}

      <Person expert={expert} />

      <span className="absolute bottom-2.5 left-2.5 rounded-full border border-white/15 bg-midnight/85 px-2.5 py-1 text-[11px] font-medium text-softwhite shadow-[0_6px_14px_-4px_rgba(0,0,0,0.45)]">
        {expert ? "BlackEyes Expert" : "You"}
      </span>
    </div>
  );
}

function CallVisual() {
  return (
    <div
      className="group/stage relative mx-auto w-full max-w-sm sm:max-w-md"
      aria-hidden="true"
    >
      {/* window */}
      <div className="relative overflow-hidden rounded-tl-[36px] rounded-br-[36px] border border-white/12 bg-midnight p-3.5 shadow-[14px_16px_36px_rgba(6,28,60,0.28),-8px_-8px_22px_rgba(255,255,255,0.75),inset_0_1px_0_rgba(255,255,255,0.18)] transition-all duration-300 group-hover/stage:-translate-y-1 group-hover/stage:shadow-[18px_22px_44px_rgba(6,28,60,0.34),-10px_-10px_26px_rgba(255,255,255,0.85),0_16px_34px_-12px_rgba(16,149,192,0.35)] sm:p-4">
        {/* curved top & right edge highlights */}
        <span className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-deepcyan via-electric to-midnight" />
        <span className="pointer-events-none absolute inset-y-0 right-0 w-[2px] bg-gradient-to-b from-electric/45 via-transparent to-electric/25" />

        {/* top-right wavy electric corner accent */}
        <svg
          viewBox="0 0 180 120"
          className="pointer-events-none absolute -right-1 -top-1 h-20 w-32 opacity-85 transition-transform duration-300 group-hover/stage:scale-105"
        >
          <path
            d="M 18 0 C 34 38, 74 24, 90 62 C 106 100, 146 86, 180 120 L 180 0 Z"
            fill="#1095C0"
            fillOpacity="0.22"
          />
          <path
            d="M 18 0 C 34 38, 74 24, 90 62 C 106 100, 146 86, 180 120"
            stroke="#1095C0"
            strokeOpacity="0.55"
            strokeWidth="2"
            fill="none"
          />
        </svg>

        {/* bottom-left wavy electric corner accent */}
        <svg
          viewBox="0 0 180 120"
          className="pointer-events-none absolute -bottom-1 -left-1 h-20 w-32 opacity-80 transition-transform duration-300 group-hover/stage:scale-105"
        >
          <path
            d="M 0 0 C 34 34, 74 20, 90 58 C 106 96, 146 82, 162 120 L 0 120 Z"
            fill="#0F4B73"
            fillOpacity="0.28"
          />
          <path
            d="M 0 0 C 34 34, 74 20, 90 58 C 106 96, 146 82, 162 120"
            stroke="#1095C0"
            strokeOpacity="0.45"
            strokeWidth="2"
            fill="none"
          />
        </svg>

        {/* header */}
        <div className="relative z-10 mb-3 flex items-center justify-between gap-2 px-1 pt-1">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-orange" />
            <span className="text-xs font-medium text-softwhite">
              Live consultation
            </span>
          </div>
          <span className="flex items-center gap-1.5 rounded-full border border-electric/35 bg-electric/15 px-2.5 py-1 text-[11px] font-medium text-softwhite shadow-[0_6px_16px_-6px_rgba(16,149,192,0.45)]">
            <Lock className="size-3 text-electric" />
            30 min · Encrypted
          </span>
        </div>

        {/* tiles */}
        <div className="relative z-10 grid grid-cols-2 gap-3">
          <Tile />
          <Tile expert />
        </div>

        {/* progress */}
        <div className="relative z-10 mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10 shadow-[inset_1px_1px_3px_rgba(0,0,0,0.45)]">
          <span className="block h-full w-2/3 rounded-full bg-gradient-to-r from-electric to-deepcyan" />
        </div>

        {/* chat */}
        <div className="relative z-10 mt-3 flex flex-col gap-2">
          <p className="max-w-[88%] self-start rounded-tl-2xl rounded-br-2xl rounded-tr-md border border-white/10 bg-white/10 px-3.5 py-2 text-xs leading-relaxed text-softwhite shadow-[0_6px_14px_-6px_rgba(0,0,0,0.35)] sm:text-[13px]">
            I need CCTV cameras for my home.
          </p>
          <p className="max-w-[88%] self-end rounded-tl-2xl rounded-br-2xl rounded-bl-md bg-electric px-3.5 py-2 text-xs font-medium leading-relaxed text-softwhite shadow-[0_10px_22px_-8px_rgba(16,149,192,0.65)] sm:text-[13px]">
            Great, we&apos;ll plan the perfect setup for you.
          </p>
        </div>

        {/* controls */}
        <div className="relative z-10 mt-3 flex items-center justify-center gap-2.5 pb-1">
          <span className="flex size-9 items-center justify-center rounded-full border border-white/12 bg-white/10 text-softwhite shadow-[0_6px_14px_-6px_rgba(0,0,0,0.4)] transition-all duration-300 group-hover/stage:border-electric/40 group-hover/stage:text-electric">
            <Mic className="size-4" />
          </span>
          <span className="flex size-9 items-center justify-center rounded-full border border-white/12 bg-white/10 text-softwhite shadow-[0_6px_14px_-6px_rgba(0,0,0,0.4)] transition-all duration-300 group-hover/stage:border-electric/40 group-hover/stage:text-electric">
            <Video className="size-4" />
          </span>
          <span className="flex h-9 w-11 items-center justify-center rounded-full bg-orange text-softwhite shadow-[0_8px_18px_-6px_rgba(232,110,10,0.65)]">
            <PhoneOff className="size-4" />
          </span>
        </div>
      </div>

      {/* floating chips */}
      <div className="absolute -left-1 top-14 z-20 flex items-center gap-2.5 rounded-tl-2xl rounded-br-2xl border border-midnight/10 bg-softwhite px-3.5 py-2 text-xs font-medium text-midnight shadow-[10px_10px_24px_rgba(6,28,60,0.16),-6px_-6px_16px_rgba(255,255,255,0.92)] transition-all duration-300 group-hover/stage:-translate-y-0.5 group-hover/stage:border-electric/45 sm:-left-6">
        <span className="flex size-6 items-center justify-center rounded-full bg-electric/15 text-deepcyan">
          <Check className="size-3.5" strokeWidth={2.5} />
        </span>
        Booking confirmed
      </div>
      <div className="absolute -right-1 bottom-28 z-20 flex items-center gap-2.5 rounded-tl-2xl rounded-br-2xl border border-midnight/10 bg-softwhite px-3.5 py-2 text-xs font-medium text-midnight shadow-[10px_10px_24px_rgba(6,28,60,0.16),-6px_-6px_16px_rgba(255,255,255,0.92)] transition-all duration-300 group-hover/stage:-translate-y-0.5 group-hover/stage:border-electric/45 sm:-right-6">
        <span className="flex size-6 items-center justify-center rounded-full bg-electric/15 text-deepcyan">
          <ShieldCheck className="size-3.5" strokeWidth={2.2} />
        </span>
        Free assessment
      </div>
    </div>
  );
}

/* ───────── Section ───────── */

export default function BookConsultation() {
  return (
    <section
      id="consultation"
      aria-labelledby="consultation-heading"
      className="relative w-full overflow-x-clip bg-bg pt-8 pb-14 md:pt-10 md:pb-20 lg:pt-12 lg:pb-24"
    >
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Left: heading + copy + bullets + CTA */}
          <div className="flex flex-col items-start gap-3.5">
            <span className="inline-flex items-center gap-2 rounded-pill border border-electric/25 bg-softwhite px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-deepcyan shadow-[6px_6px_14px_rgba(6,28,60,0.08),-6px_-6px_14px_rgba(255,255,255,0.9)]">
              <span className="size-1.5 rounded-full bg-orange" />
              Free Consultation
            </span>

            <h2
              id="consultation-heading"
              className="max-w-lg font-display text-[1.8rem] font-semibold leading-[1.15] tracking-[-0.02em] text-midnight sm:text-[2.25rem] lg:text-[2.5rem]"
            >
              Let&apos;s discuss your{" "}
              <span className="text-electric">digital security</span> needs
            </h2>

            <div className="flex max-w-lg flex-col gap-2 text-[0.95rem] leading-relaxed text-fg-muted">
              <p>
                Your property deserves a plan, not guesswork. In 30 minutes our
                security specialists will assess your space and map out the
                exact CCTV, smart home and networking setup you need.
              </p>
              <p>
                You get a clear quote and zero obligation. Spots fill fast, so
                book yours today.
              </p>
            </div>

            <ul className="flex max-w-lg flex-col gap-2.5 pt-0.5">
              {STEPS.map(({ label, icon: StepIcon }) => (
                <li
                  key={label}
                  className="group/step flex items-center gap-2.5"
                >
                  <span
                    className="flex size-7 shrink-0 items-center justify-center rounded-full bg-electric/12 text-deepcyan transition-all duration-300 group-hover/step:bg-electric group-hover/step:text-softwhite"
                    aria-hidden="true"
                  >
                    <StepIcon className="size-3.5" strokeWidth={2} />
                  </span>
                  <span className="text-[0.95rem] font-medium text-midnight transition-colors duration-300 group-hover/step:text-deepcyan">
                    {label}
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex w-full flex-col items-start gap-2 pt-2">
              <Link
                href="/meeting"
                className="group/cta relative inline-flex h-11 w-full items-center justify-center gap-2.5 overflow-hidden rounded-pill bg-electric px-6 text-sm font-semibold whitespace-nowrap text-softwhite shadow-[8px_8px_20px_rgba(15,75,115,0.25),-4px_-4px_10px_rgba(255,255,255,0.9)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-deepcyan hover:shadow-[0_14px_28px_-6px_rgba(16,149,192,0.65)] active:translate-y-0 sm:w-auto"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-softwhite/30 to-transparent transition-transform duration-700 ease-out group-hover/cta:translate-x-full"
                />
                <span className="relative z-10">Book a Free Consultation</span>
                <ArrowRight
                  className="relative z-10 size-4 transition-transform duration-300 group-hover/cta:translate-x-1.5"
                  aria-hidden="true"
                />
              </Link>
              <p className="text-[0.825rem] text-fg-muted">
                30 minutes · No obligation · Confirmed instantly
              </p>
            </div>
          </div>

          {/* Right: graphic */}
          <div className="flex items-center justify-center py-2">
            <CallVisual />
          </div>
        </div>
      </div>
    </section>
  );
}