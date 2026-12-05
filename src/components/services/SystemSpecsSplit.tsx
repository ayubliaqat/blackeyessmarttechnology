import { Camera, HardDrive, BatteryCharging, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";

/* ==========================================================================
   Types
   ========================================================================== */
export type SpecBullet = {
  icon: LucideIcon;
  label: string;
  detail: string;
};

export type QuickStat = {
  value: string;
  label: string;
};

export type SystemSpecsSplitProps = {
  badge?: string;
  title?: string;
  highlight?: string;
  description?: string;
  bullets?: SpecBullet[];
  panelLabel?: string;
  panelDescription?: string;
  stats?: QuickStat[];
};

/* ==========================================================================
   Default content (CCTV page keeps working with no props)
   ========================================================================== */
const DEFAULT_BULLETS: SpecBullet[] = [
  {
    icon: Camera,
    label: "Lens & Resolution:",
    detail:
      "4K and Full HD dome/bullet options with wide viewing angles and night vision.",
  },
  {
    icon: HardDrive,
    label: "Storage & Playback:",
    detail:
      "Local NVR hard-drive recording sized for weeks of continuous footage plus mobile playback.",
  },
  {
    icon: BatteryCharging,
    label: "Power & Outage Readiness:",
    detail:
      "Compatible with UPS and inverter backup lines so cameras stay online during power cuts.",
  },
  {
    icon: Wrench,
    label: "Maintenance & Support:",
    detail:
      "Scheduled camera cleaning, angle checks, and on-site service when you need adjustments.",
  },
];

const DEFAULT_STATS: QuickStat[] = [
  { value: "4K / IP67", label: "Outdoor & Indoor Options" },
  { value: "UPS Ready", label: "Backup Power Support" },
  { value: "Local NVR", label: "Private On-Site Storage" },
  { value: "On-Site", label: "Inspection & Tuning" },
];

export default function SystemSpecsSplit({
  badge = "Hardware & Setup Details",
  title = "Practical Specs for",
  highlight = "Everyday Operation",
  description = "We match camera lenses, storage capacity, and backup power to how your home, office, or facility runs day to day.",
  bullets = DEFAULT_BULLETS,
  panelLabel = "System Configuration",
  panelDescription = "Every setup is planned around your room sizes, cable routes, and retention needs before installation starts.",
  stats = DEFAULT_STATS,
}: SystemSpecsSplitProps) {
  return (
    <section
      aria-labelledby="specs-split-heading"
      className="relative w-full overflow-x-clip bg-bg pt-6 pb-12 md:pt-8 md:pb-16 lg:pt-10 lg:pb-20"
    >
      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid items-center gap-8 rounded-[36px_0_36px_0] border border-[#D9E2EC] bg-white p-6 shadow-[0_14px_32px_-12px_rgba(6,28,60,0.14)] sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:p-14">
          {/* Left side: heading, description, bullets */}
          <div className="flex flex-col items-start text-left">
            <div className="mb-4 inline-flex items-center gap-2 rounded-pill border border-[#1095C0] bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0F4B73]">
              <span className="size-1.5 rounded-full bg-[#F97316]" />
              <span>{badge}</span>
            </div>

            <h2
              id="specs-split-heading"
              className="font-display text-[1.85rem] font-semibold leading-[1.15] tracking-[-0.02em] text-[#061C3C] sm:text-[2.25rem] lg:text-[2.5rem]"
            >
              {title} <span className="text-[#1095C0]">{highlight}</span>
            </h2>

            <p className="mt-4 max-w-[52ch] text-sm leading-[1.7] text-[#1E3A5F] sm:text-base">
              {description}
            </p>

            <ul className="mt-7 w-full space-y-4">
              {bullets.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.label}
                    className="flex items-start gap-4 border-b border-[#D9E2EC] pb-4 last:border-b-0 last:pb-0"
                  >
                    <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-[10px_0_10px_0] bg-[#1095C0] text-white">
                      <Icon className="size-4" aria-hidden />
                    </span>

                    <p className="text-sm leading-[1.7] text-[#1E3A5F]">
                      <strong className="font-semibold text-[#061C3C]">
                        {item.label}
                      </strong>{" "}
                      {item.detail}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right side: dark summary panel */}
          <div className="relative overflow-hidden rounded-[28px_0_28px_0] bg-[#061C3C] p-6 text-white shadow-[0_18px_40px_-16px_rgba(6,28,60,0.45)] sm:p-8 lg:p-9">
            <svg
              aria-hidden="true"
              viewBox="0 0 110 110"
              fill="none"
              className="pointer-events-none absolute top-0 right-0 h-20 w-20"
            >
              <path d="M 38 0 L 110 0 L 110 72 Z" fill="#0F4B73" />
              <path d="M 66 0 L 110 0 L 110 44 Z" fill="#1095C0" />
              <path d="M 90 0 L 110 0 L 110 20 Z" fill="#F97316" />
            </svg>

            <div className="relative z-10">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#5ce1e6]">
                {panelLabel}
              </span>

              <p className="mt-3 max-w-[40ch] text-sm leading-[1.7] text-white/90">
                {panelDescription}
              </p>

              <div className="mt-7 grid grid-cols-2 gap-4">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-[16px_0_16px_0] border border-[#1095C0] bg-[#0F4B73] p-4 sm:p-5"
                  >
                    <div className="font-display text-base font-semibold text-white sm:text-lg">
                      {stat.value}
                    </div>
                    <div className="mt-1.5 text-xs leading-snug text-white/85">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}