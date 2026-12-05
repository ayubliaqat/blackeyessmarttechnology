import { Home, Building2, Store, Warehouse } from "lucide-react";
import type { LucideIcon } from "lucide-react";

/* ==========================================================================
   Types
   ========================================================================== */
export type SectorItem = {
  icon: LucideIcon;
  title: string;
  description: string;
  /** Optional. If left out, it is numbered automatically (01, 02, 03...) */
  code?: string;
};

export type SectorsGridProps = {
  badge?: string;
  title?: string;
  highlight?: string;
  description?: string;
  sectors?: SectorItem[];
  footerLabel?: string;
};

/* ==========================================================================
   Default content (CCTV page keeps working with no props)
   ========================================================================== */
const DEFAULT_SECTORS: SectorItem[] = [
  {
    icon: Home,
    title: "Homes & Residential Villas",
    description:
      "Cover main gates, driveways, and boundary walls with night-vision cameras and instant phone alerts.",
  },
  {
    icon: Building2,
    title: "Offices & IT Workspaces",
    description:
      "Monitor reception areas, server rooms, and floor corridors with discreet dome cameras and central recording.",
  },
  {
    icon: Store,
    title: "Retail Shops & Plazas",
    description:
      "Keep clear visibility over cash counters, stockrooms, and customer entrances during and after store hours.",
  },
  {
    icon: Warehouse,
    title: "Factories & Warehouses",
    description:
      "Long-range outdoor bullet cameras built to cover loading bays, wide yards, and high-ceiling storage floors.",
  },
];

/* Keeps the grid balanced when a page has 3 cards instead of 4 */
const GRID_COLS: Record<number, string> = {
  1: "lg:grid-cols-1",
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
};

export default function SectorsGrid({
  badge = "Where We Install",
  title = "Properties We Secure",
  highlight = "Across Pakistan",
  description = "Every site has different blind spots and lighting conditions. We size camera counts, lenses, and storage to fit your layout.",
  sectors = DEFAULT_SECTORS,
  footerLabel = "Tailored Setup",
}: SectorsGridProps) {
  const gridCols = GRID_COLS[sectors.length] ?? "lg:grid-cols-4";

  return (
    <section
      aria-labelledby="sectors-heading"
      className="relative w-full overflow-x-clip bg-bg pt-6 pb-12 md:pt-8 md:pb-16 lg:pt-10 lg:pb-20"
    >
      <style>{`
        .sector-card {
          position: relative;
          overflow: hidden;
          border: 1.5px solid #D9E2EC;
          border-radius: 36px 0 36px 0;
          background: #FFFFFF;
          box-shadow: 0 14px 32px -12px rgba(6, 28, 60, 0.14), 0 4px 10px -2px rgba(6, 28, 60, 0.06);
          transition: transform 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease;
        }

        .sector-card:hover {
          transform: translateY(-6px);
          border-color: #1095C0;
          box-shadow: 0 24px 44px -14px rgba(6, 28, 60, 0.22), 0 8px 18px -4px rgba(16, 149, 192, 0.2);
        }

        .sector-code {
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        }
      `}</style>

      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Heading block */}
        <div className="mx-auto max-w-[720px] text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-pill border border-[#1095C0] bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0F4B73] shadow-xs">
            <span className="size-1.5 rounded-full bg-[#F97316]" />
            <span>{badge}</span>
          </div>

          <h2
            id="sectors-heading"
            className="font-display text-[1.85rem] font-semibold leading-[1.15] tracking-[-0.02em] text-[#061C3C] sm:text-[2.25rem] lg:text-[2.5rem]"
          >
            {title} <span className="text-[#1095C0]">{highlight}</span>
          </h2>

          <p className="mx-auto mt-4 max-w-[56ch] text-[0.95rem] leading-[1.7] text-[#1E3A5F] md:text-base">
            {description}
          </p>
        </div>

        {/* Cards */}
        <div
          className={`mt-10 grid gap-6 sm:grid-cols-2 lg:mt-12 lg:gap-8 ${gridCols}`}
        >
          {sectors.map((sector, index) => {
            const Icon = sector.icon;
            const code = sector.code ?? String(index + 1).padStart(2, "0");

            return (
              <article
                key={sector.title}
                className="sector-card group flex h-full flex-col justify-between px-7 pt-8 pb-9 sm:px-8 sm:pt-9 sm:pb-10"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 110 110"
                  fill="none"
                  className="pointer-events-none absolute top-0 right-0 h-20 w-20"
                >
                  <path d="M 38 0 L 110 0 L 110 72 Z" fill="#061C3C" />
                  <path d="M 66 0 L 110 0 L 110 44 Z" fill="#1095C0" />
                  <path d="M 90 0 L 110 0 L 110 20 Z" fill="#F97316" />
                </svg>

                <svg
                  aria-hidden="true"
                  viewBox="0 0 64 64"
                  fill="none"
                  className="pointer-events-none absolute bottom-0 left-0 h-11 w-11"
                >
                  <path d="M 0 22 L 0 64 L 42 64 Z" fill="#061C3C" />
                  <path d="M 0 42 L 0 64 L 22 64 Z" fill="#1095C0" />
                </svg>

                <div className="relative z-10">
                  <div className="mb-6 flex items-center gap-4">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-[16px_0_16px_0] bg-[#1095C0] text-white shadow-[0_8px_18px_-6px_rgba(16,149,192,0.5)] transition-colors duration-300 group-hover:bg-[#0F4B73]">
                      <Icon className="size-5 text-white" aria-hidden="true" />
                    </div>

                    <span className="sector-code rounded-pill border border-[#1095C0] bg-white px-3 py-1 text-xs font-bold tracking-widest text-[#0F4B73] transition-colors duration-300 group-hover:bg-[#1095C0] group-hover:text-white">
                      {code}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-semibold leading-snug text-[#0F4B73] transition-colors duration-300 group-hover:text-[#1095C0]">
                    {sector.title}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.7] text-[#1E3A5F]">
                    {sector.description}
                  </p>
                </div>

                <div className="relative z-10 mt-7 flex items-center justify-between border-t border-[#D9E2EC] pt-4 text-xs font-semibold text-[#0F4B73] transition-colors duration-300 group-hover:text-[#1095C0]">
                  <span className="pl-2">{footerLabel}</span>
                  <span
                    aria-hidden="true"
                    className="font-bold transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}