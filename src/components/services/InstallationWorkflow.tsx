import { ClipboardCheck, Sliders, Wrench, Smartphone } from "lucide-react";
import type { LucideIcon } from "lucide-react";

/* ==========================================================================
   Types
   ========================================================================== */
export type WorkflowStep = {
  icon: LucideIcon;
  label: string;
  /** Optional. If left out, it is numbered automatically (01, 02, 03...) */
  number?: string;
};

export type InstallationWorkflowProps = {
  title?: string;
  highlight?: string;
  steps?: WorkflowStep[];
  /** Optional. If left out, it becomes "{steps.length}-Step Process" */
  badge?: string;
  description?: string;
};

/* ==========================================================================
   Default content (CCTV page keeps working with no props)
   ========================================================================== */
const DEFAULT_STEPS: WorkflowStep[] = [
  { icon: ClipboardCheck, label: "On-Site Property Survey" },
  { icon: Sliders, label: "Camera & Cabling Layout Plan" },
  { icon: Wrench, label: "Clean Conduit & Hardware Setup" },
  { icon: Smartphone, label: "Mobile App Setup & Handover" },
];

export default function InstallationWorkflow({
  title = "How We Deliver Your",
  highlight = "Installation",
  steps = DEFAULT_STEPS,
  badge,
  description = "From the initial walkthrough to configuring live camera feeds on your phone, our technicians handle every step cleanly without disrupting your routine.",
}: InstallationWorkflowProps) {
  const badgeText = badge ?? `${steps.length}-Step Process`;

  return (
    <section
      aria-labelledby="workflow-heading"
      className="relative w-full overflow-x-clip bg-bg pt-6 pb-12 md:pt-8 md:pb-16 lg:pt-10 lg:pb-20"
    >
      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="relative overflow-hidden rounded-[36px_0_36px_0] border border-midnight/15 bg-white shadow-[0_22px_54px_-24px_rgba(6,28,60,0.22)]">
          {/* Dark curved background (desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden lg:block"
          >
            <svg
              viewBox="0 0 1200 420"
              preserveAspectRatio="none"
              className="h-full w-full"
            >
              <path
                d="
                  M 660 0
                  C 535 45, 550 105, 675 155
                  C 800 205, 515 245, 555 315
                  C 585 365, 520 395, 490 420
                  L 1200 420
                  L 1200 0
                  Z
                "
                fill="#061C3C"
              />
              <path
                d="
                  M 642 0
                  C 517 45, 532 105, 657 155
                  C 782 205, 497 245, 537 315
                  C 567 365, 502 395, 472 420
                "
                stroke="#1095C0"
                strokeWidth="4"
                fill="none"
              />
            </svg>
          </div>

          <div className="relative z-10 grid items-center gap-7 p-5 sm:gap-8 sm:p-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:p-14">
            {/* Left: title + steps */}
            <div className="flex flex-col items-start text-left">
              <h2
                id="workflow-heading"
                className="font-display text-[1.75rem] font-semibold leading-[1.15] tracking-[-0.02em] text-[#061C3C] sm:text-[2.25rem] lg:text-[2.5rem]"
              >
                {title} <span className="text-[#1095C0]">{highlight}</span>
              </h2>

              <ul className="mt-6 w-full max-w-[460px] space-y-3.5 sm:mt-7 sm:space-y-4">
                {steps.map((item, index) => {
                  const Icon = item.icon;
                  const number =
                    item.number ?? String(index + 1).padStart(2, "0");

                  return (
                    <li
                      key={item.label}
                      className="group flex items-center gap-3.5 border-b border-[#D9E2EC] pb-3.5 last:border-b-0 last:pb-0 sm:gap-4 sm:pb-4"
                    >
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px_0_10px_0] bg-[#1095C0] text-white transition-transform duration-300 group-hover:scale-105">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>

                      <span className="font-mono text-xs font-bold text-[#1095C0]">
                        {number}
                      </span>

                      <span className="font-display text-sm font-semibold text-[#061C3C] transition-colors duration-300 group-hover:text-[#1095C0] sm:text-base">
                        {item.label}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Right: badge + paragraph (gets its own dark panel on mobile so white text stays readable) */}
            <div className="flex flex-col items-start text-left text-white max-lg:rounded-[24px_0_24px_0] max-lg:bg-[#061C3C] max-lg:p-5 sm:max-lg:p-8 lg:pl-8">
              <div className="inline-flex items-center gap-2 rounded-pill border border-[#1095C0] bg-[#0F4B73] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white">
                <span className="size-1.5 rounded-full bg-[#F97316]" />
                <span>{badgeText}</span>
              </div>

              <p className="mt-4 max-w-[40ch] text-sm leading-[1.75] text-white sm:mt-5 sm:text-lg">
                {description}
              </p>

              <div className="mt-5 h-[3px] w-16 rounded-full bg-[#1095C0] sm:mt-6" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}