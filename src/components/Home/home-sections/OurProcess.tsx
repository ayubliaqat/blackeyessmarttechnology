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
    detail: "Understand",
    description:
      "We learn about your property, security concerns, and the protection you actually need.",
    icon: ClipboardList,
  },
  {
    number: "02",
    title: "Design",
    detail: "Plan",
    description:
      "We assess your space and plan the ideal equipment, positioning, and system configuration.",
    icon: ScanSearch,
  },
  {
    number: "03",
    title: "Install",
    detail: "Execute",
    description:
      "Our team installs and configures every component with care and attention to detail.",
    icon: Settings2,
  },
  {
    number: "04",
    title: "Protect",
    detail: "Deliver",
    description:
      "We test your system, explain how everything works, and remain available when you need us.",
    icon: ShieldCheck,
  },
];

const BRANCHES = [
  "M500 330 C390 310 125 300 125 108",
  "M500 330 C470 270 375 240 375 108",
  "M500 330 C530 270 625 240 625 108",
  "M500 330 C610 310 875 300 875 108",
];

export default function Process() {
  return (
    <section
      id="process"
      aria-label="Our process"
      className="relative w-full overflow-x-clip bg-bg pt-8 pb-14 md:pt-10 md:pb-20 lg:pt-12 lg:pb-24"
    >
      <div className="relative mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Section heading */}
        <div className="mx-auto mb-12 flex max-w-[640px] flex-col items-center gap-3 text-center lg:mb-16">
          <span className="inline-flex items-center gap-2 rounded-pill border border-electric/25 bg-softwhite px-4 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-deepcyan shadow-[6px_6px_14px_rgba(6,28,60,0.08),-6px_-6px_14px_rgba(255,255,255,0.9)]">
            <span className="size-1.5 rounded-full bg-orange" />
            Our Process
          </span>

          <h2 className="font-display text-[1.8rem] font-semibold leading-[1.15] tracking-[-0.02em] text-midnight sm:text-[2.25rem] lg:text-[2.6rem]">
            Every step builds <span className="text-electric">protection</span>
          </h2>

          <p className="max-w-[52ch] text-[0.95rem] leading-relaxed text-fg-muted md:text-base">
            From the first conversation to the final installation, every stage
            is connected by one goal: your security.
          </p>
        </div>

        {/* Desktop / tablet tree */}
        <div className="relative mx-auto hidden max-w-[1140px] md:block">
          <div className="relative">
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              viewBox="0 0 1000 440"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M500 398 L500 330"
                stroke="#1095C0"
                strokeOpacity="0.65"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              {BRANCHES.map((d) => (
                <path
                  key={d}
                  d={d}
                  stroke="#1095C0"
                  strokeOpacity="0.42"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
              ))}
            </svg>

            <div className="relative z-10 grid grid-cols-4 gap-5 lg:gap-7">
              {STEPS.map((step) => {
                const Icon = step.icon;
                return (
                  <article
                    key={step.number}
                    className="group relative flex flex-col items-center overflow-hidden rounded-tl-[36px] rounded-br-[36px] border border-midnight/10 bg-softwhite px-5 py-6 text-center shadow-[12px_12px_28px_rgba(6,28,60,0.12),-10px_-10px_24px_rgba(255,255,255,0.92),inset_0_1px_0_rgba(255,255,255,0.95)] transition-all duration-300 hover:-translate-y-1.5 hover:border-electric/50 hover:shadow-[16px_18px_36px_rgba(6,28,60,0.16),-10px_-10px_26px_rgba(255,255,255,0.95),0_14px_32px_-12px_rgba(16,149,192,0.32)]"
                  >
                    {/* Curved top & right edge highlights */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-deepcyan via-electric to-midnight opacity-80 transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 right-0 w-[2px] bg-gradient-to-b from-electric/35 via-transparent to-electric/20 opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                    />

                    {/* Top-right & bottom-left wavy electric accents */}
                    <svg
                      viewBox="0 0 140 90"
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-1 -top-1 h-16 w-24 opacity-75 transition-transform duration-300 group-hover:scale-105"
                    >
                      <path
                        d="M 14 0 C 26 28, 56 18, 70 46 C 84 74, 114 64, 140 90 L 140 0 Z"
                        fill="#1095C0"
                        fillOpacity="0.14"
                      />
                      <path
                        d="M 14 0 C 26 28, 56 18, 70 46 C 84 74, 114 64, 140 90"
                        stroke="#1095C0"
                        strokeOpacity="0.45"
                        strokeWidth="1.8"
                        fill="none"
                      />
                    </svg>

                    <svg
                      viewBox="0 0 140 90"
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-1 -left-1 h-16 w-24 opacity-75 transition-transform duration-300 group-hover:scale-105"
                    >
                      <path
                        d="M 0 0 C 26 26, 56 16, 70 44 C 84 72, 114 62, 126 90 L 0 90 Z"
                        fill="#0F4B73"
                        fillOpacity="0.16"
                      />
                      <path
                        d="M 0 0 C 26 26, 56 16, 70 44 C 84 72, 114 62, 126 90"
                        stroke="#1095C0"
                        strokeOpacity="0.42"
                        strokeWidth="1.8"
                        fill="none"
                      />
                    </svg>

                    <div className="relative z-10 flex size-[68px] items-center justify-center rounded-tl-2xl rounded-br-2xl border border-electric/25 bg-bg text-deepcyan shadow-[5px_5px_12px_rgba(6,28,60,0.1),-4px_-4px_10px_rgba(255,255,255,0.95)] transition-all duration-300 group-hover:scale-105 group-hover:border-electric group-hover:bg-electric group-hover:text-softwhite group-hover:shadow-[0_10px_22px_-6px_rgba(16,149,192,0.55)]">
                      <Icon size={24} strokeWidth={1.8} aria-hidden="true" />
                      <span className="absolute -right-2 -top-2 rounded-full border-2 border-softwhite bg-midnight px-2 py-0.5 font-mono text-[10px] font-semibold leading-none text-electric shadow-[0_4px_10px_rgba(6,28,60,0.25)] transition-colors duration-300 group-hover:bg-deepcyan group-hover:text-softwhite">
                        {step.number}
                      </span>
                    </div>

                    <span className="relative z-10 mt-4 text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-electric">
                      {step.detail}
                    </span>

                    <h3 className="relative z-10 mt-1 font-display text-lg font-semibold leading-snug text-midnight transition-colors duration-300 group-hover:text-deepcyan">
                      {step.title}
                    </h3>

                    <p className="relative z-10 mt-2 max-w-[235px] text-[0.875rem] leading-[1.6] text-fg-muted">
                      {step.description}
                    </p>
                  </article>
                );
              })}
            </div>

            {/* Root hub */}
            <div className="group/hub relative z-20 mx-auto mt-12 flex w-fit flex-col items-center gap-1 lg:mt-14">
              <div className="flex size-[78px] items-center justify-center rounded-full bg-midnight text-electric ring-4 ring-electric/25 shadow-[10px_12px_26px_rgba(6,28,60,0.32),-6px_-6px_16px_rgba(255,255,255,0.85),0_12px_28px_-6px_rgba(16,149,192,0.45)] transition-all duration-300 group-hover/hub:-translate-y-0.5 group-hover/hub:ring-electric/45">
                <Shield size={30} strokeWidth={1.6} aria-hidden="true" />
              </div>
              <span className="mt-3 font-display text-base font-semibold text-midnight">
                Your property
              </span>
              <span className="text-xs text-fg-muted">
                The centre of every system we build
              </span>
            </div>
          </div>
        </div>

        {/* Mobile timeline */}
        <div className="relative mx-auto max-w-[460px] md:hidden">
          <div
            aria-hidden="true"
            className="absolute bottom-[92px] left-[26px] top-8 w-px bg-electric/40"
          />

          <ol className="flex flex-col gap-6">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <li key={step.number} className="relative flex gap-4">
                  <div className="relative z-10 flex size-[54px] shrink-0 items-center justify-center rounded-tl-2xl rounded-br-2xl border border-electric/25 bg-softwhite text-deepcyan shadow-[6px_6px_14px_rgba(6,28,60,0.12),-4px_-4px_10px_rgba(255,255,255,0.92)]">
                    <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                    <span className="absolute -right-1.5 -top-1.5 rounded-full border-2 border-bg bg-midnight px-1.5 py-0.5 font-mono text-[10px] font-semibold leading-none text-electric">
                      {step.number}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col gap-1 rounded-tl-[24px] rounded-br-[24px] border border-midnight/10 bg-softwhite p-4 shadow-[8px_8px_20px_rgba(6,28,60,0.1),-6px_-6px_14px_rgba(255,255,255,0.9)]">
                    <span className="text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-electric">
                      {step.detail}
                    </span>
                    <h3 className="font-display text-base font-semibold leading-snug text-midnight">
                      {step.title}
                    </h3>
                    <p className="text-[0.875rem] leading-[1.6] text-fg-muted">
                      {step.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="mt-7 flex items-center gap-4 rounded-tl-[24px] rounded-br-[24px] border border-midnight/10 bg-softwhite p-4 shadow-[8px_8px_20px_rgba(6,28,60,0.1),-6px_-6px_14px_rgba(255,255,255,0.9)]">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-midnight text-electric ring-2 ring-electric/30">
              <Shield size={21} aria-hidden="true" />
            </div>
            <span className="font-display text-sm font-semibold text-midnight">
              BlackEyes. Smart solutions for all.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}