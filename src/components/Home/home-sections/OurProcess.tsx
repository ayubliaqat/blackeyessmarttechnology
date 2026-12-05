import {
  ClipboardList,
  ScanSearch,
  Settings2,
  ShieldCheck,
  Shield,
} from "lucide-react";

const STEPS = [
  {
    number: "01",
    title: "Discover",
    tag: "Understand needs",
    description:
      "We assess your property, security risks, and exact protection goals.",
    icon: ClipboardList,
  },
  {
    number: "02",
    title: "Design",
    tag: "Tailored blueprint",
    description:
      "We plan optimal camera angles, access points, and network coverage.",
    icon: ScanSearch,
  },
  {
    number: "03",
    title: "Install",
    tag: "Precision setup",
    description:
      "Our engineers mount, wire, and configure every device cleanly.",
    icon: Settings2,
  },
  {
    number: "04",
    title: "Protect",
    tag: "Ongoing support",
    description:
      "We test everything, walk you through controls, and stay on call.",
    icon: ShieldCheck,
  },
] as const;

export default function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative w-full overflow-hidden bg-midnight pt-12 pb-12 text-softwhite md:pt-14 md:pb-14 lg:pt-16 lg:pb-16"
    >
      {/* Top Curved Edge + Glowing Orange Rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 56"
          fill="none"
          preserveAspectRatio="none"
          className="h-6 w-full sm:h-9 lg:h-11"
        >
          <defs>
            <linearGradient
              id="processTopEdgeRim"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#FF6B00" stopOpacity="0" />
              <stop offset="30%" stopColor="#FF6B00" stopOpacity="0.55" />
              <stop offset="50%" stopColor="#1095C0" stopOpacity="0.85" />
              <stop offset="70%" stopColor="#FF6B00" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#FF6B00" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 0 H1440 V6 Q720 54 0 6 Z" className="fill-bg" />
          <path
            d="M0 6 Q720 54 1440 6"
            stroke="url(#processTopEdgeRim)"
            strokeWidth="2.5"
          />
        </svg>
      </div>

      {/* Subtle Orange Ambient Glow Behind Heading */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-8 h-52 w-[480px] -translate-x-1/2 rounded-full bg-orange/12 blur-[100px]"
      />

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Top Centered Title & Description */}
        <div className="mx-auto mb-8 flex max-w-[600px] flex-col items-center gap-2 text-center md:mb-10">
          <span className="inline-flex items-center gap-2 rounded-pill border border-orange/40 bg-orange/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-orange shadow-[0_0_20px_rgba(255,107,0,0.18)]">
            <span className="size-1.5 rounded-full bg-orange shadow-[0_0_8px_#FF6B00]" />
            Our Process
          </span>

          <h2
            id="process-heading"
            className="font-display text-[1.85rem] font-semibold leading-[1.15] tracking-[-0.02em] text-softwhite sm:text-[2.25rem] lg:text-[2.5rem]"
          >
            Every step builds <span className="text-orange">protection</span>
          </h2>

          <p className="max-w-[50ch] text-[0.95rem] leading-relaxed text-softwhite/70 md:text-base">
            From initial site survey to final handover, every stage connects
            around securing your property.
          </p>
        </div>

        {/* Compact 4-Step Cards with Connecting Line */}
        <div className="relative mx-auto max-w-[1280px]">
          {/* Desktop Horizontal Connecting Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[10%] right-[10%] top-10 hidden h-[2px] bg-gradient-to-r from-orange/25 via-orange/60 to-electric/50 lg:block"
          />

          <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step) => {
              const Icon = step.icon;

              return (
                <li
                  key={step.number}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-tl-2xl rounded-br-2xl border border-softwhite/12 bg-softwhite/[0.04] p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-orange/60 hover:bg-softwhite/[0.08] hover:shadow-[0_16px_34px_-10px_rgba(255,107,0,0.3)]"
                >
                  {/* Top Orange-to-Electric Hover Bar */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] scale-x-0 bg-gradient-to-r from-orange via-amber-400 to-electric transition-transform duration-300 group-hover:scale-x-100"
                  />

                  {/* Top Row: Icon + Step Number */}
                  <div className="flex items-center justify-between">
                    <span className="flex size-11 items-center justify-center rounded-tl-xl rounded-br-xl border border-orange/30 bg-orange/12 text-orange transition-all duration-300 group-hover:border-orange group-hover:bg-orange group-hover:text-softwhite">
                      <Icon className="size-5" strokeWidth={2} />
                    </span>

                    <span className="rounded-pill border border-softwhite/12 bg-midnight/80 px-2.5 py-0.5 font-mono text-xs font-semibold text-orange">
                      {step.number}
                    </span>
                  </div>

                  {/* Bottom Row: Title, Tag & Concise Description */}
                  <div className="mt-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-electric">
                      {step.tag}
                    </p>
                    <h3 className="mt-0.5 font-display text-lg font-semibold leading-tight text-softwhite transition-colors group-hover:text-orange">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-softwhite/70 sm:text-[0.82rem]">
                      {step.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* Compact Bottom Protection Anchor */}
          <div className="mt-7 flex justify-center">
            <div className="inline-flex items-center gap-3 rounded-pill border border-softwhite/12 bg-softwhite/[0.05] px-4 py-2 backdrop-blur-md">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-orange/15 text-orange ring-1 ring-orange/40">
                <Shield className="size-3.5" strokeWidth={2.2} />
              </span>
              <span className="font-display text-xs font-semibold text-softwhite sm:text-sm">
                Your Property at the Centre
              </span>
              <span className="hidden text-xs text-softwhite/60 sm:inline">
                • End-to-end reliability
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Curved Edge + Glowing Orange Rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 56"
          fill="none"
          preserveAspectRatio="none"
          className="h-6 w-full sm:h-9 lg:h-11"
        >
          <defs>
            <linearGradient
              id="processBottomEdgeRim"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#FF6B00" stopOpacity="0" />
              <stop offset="25%" stopColor="#FF6B00" stopOpacity="0.6" />
              <stop offset="50%" stopColor="#FF6B00" stopOpacity="0.9" />
              <stop offset="75%" stopColor="#1095C0" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#FF6B00" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 50 Q720 2 1440 50"
            stroke="url(#processBottomEdgeRim)"
            strokeWidth="2.5"
          />
          <path d="M0 50 Q720 2 1440 50 V56 H0 Z" className="fill-bg" />
        </svg>
      </div>
    </section>
  );
}