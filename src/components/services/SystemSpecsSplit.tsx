"use client";

import type { ComponentType } from "react";
import { Camera, HardDrive, BatteryCharging, Wrench } from "lucide-react";

export interface SystemSpecItem {
  icon: ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  label: string;
  detail: string;
}

export interface SystemSpecsSplitProps {
  badge?: string;
  titlePrefix?: string;
  titleHighlight: string;
  titleSuffix?: string;
  description: string;
  items?: SystemSpecItem[];
  imageSrc: string;
  imageAlt: string;
}

const DEFAULT_SPEC_ITEMS: SystemSpecItem[] = [
  {
    icon: Camera,
    label: "Lens & Resolution:",
    detail: "4K and Full HD dome/bullet options with wide viewing angles and night vision.",
  },
  {
    icon: HardDrive,
    label: "Storage & Playback:",
    detail: "Local NVR hard-drive recording sized for weeks of continuous footage plus mobile playback.",
  },
  {
    icon: BatteryCharging,
    label: "Power & Outage Readiness:",
    detail: "Compatible with UPS and inverter backup lines so cameras stay online during power cuts.",
  },
  {
    icon: Wrench,
    label: "Maintenance & Support:",
    detail: "Scheduled camera cleaning, angle checks, and on-site service when you need adjustments.",
  },
];

export default function SystemSpecsSplit({
  badge = "Hardware & Setup Details",
  titlePrefix = "Practical Specs for",
  titleHighlight,
  titleSuffix,
  description,
  items = DEFAULT_SPEC_ITEMS,
  imageSrc,
  imageAlt,
}: SystemSpecsSplitProps) {
  return (
    <section
      aria-labelledby="specs-split-heading"
      className="relative w-full overflow-x-clip bg-bg pt-0 pb-8 md:pb-10 lg:pb-12"
    >
      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid items-center gap-8 rounded-[36px_0_36px_0] border border-[#D9E2EC] bg-white p-6 shadow-[0_14px_32px_-12px_rgba(6,28,60,0.14)] sm:p-9 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 lg:p-11">
          <div className="flex flex-col items-start text-left">
            <div className="mb-3 inline-flex items-center gap-2 rounded-pill border border-[#1095C0] bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#0F4B73]">
              <span className="size-1.5 rounded-full bg-[#F97316]" />
              <span>{badge}</span>
            </div>

            <h2
              id="specs-split-heading"
              className="font-display text-[1.85rem] font-semibold leading-[1.15] tracking-[-0.02em] text-[#061C3C] sm:text-[2.25rem] lg:text-[2.5rem]"
            >
              {titlePrefix ? <span>{titlePrefix} </span> : null}
              <span className="text-[#1095C0]">{titleHighlight}</span>
              {titleSuffix ? <span> {titleSuffix}</span> : null}
            </h2>

            <p className="mt-3 max-w-[52ch] text-sm leading-[1.65] text-[#1E3A5F] sm:text-base">
              {description}
            </p>

            <ul className="mt-5 w-full space-y-3.5">
              {items.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.label}
                    className="flex items-start gap-3.5 border-b border-[#D9E2EC] pb-3.5 last:border-b-0 last:pb-0"
                  >
                    <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-[10px_0_10px_0] bg-[#1095C0] text-white">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>

                    <p className="text-sm leading-[1.65] text-[#1E3A5F]">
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

          <div className="relative overflow-hidden rounded-[28px_0_28px_0] border border-[#061C3C]/15 bg-[#061C3C] shadow-[0_18px_40px_-16px_rgba(6,28,60,0.45)]">
            <img
              src={imageSrc}
              alt={imageAlt}
              className="aspect-[4/3] h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}