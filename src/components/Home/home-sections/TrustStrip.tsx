import { Clock, Layers, ShieldCheck, Users, Wrench } from "lucide-react";

const ITEMS = [
  { icon: Clock, title: "24/7 Support" },
  { icon: Wrench, title: "Design to Installation" },
  { icon: Layers, title: "Six Integrated Systems" },
  { icon: Users, title: "One Accountable Team" },
  { icon: ShieldCheck, title: "Ongoing Care" },
];

export default function TrustStrip() {
  return (
    <section
      id="trust-strip"
      aria-label="Why choose BlackEyes"
      className="relative w-full overflow-x-clip bg-bg pt-4 pb-10 md:pt-6 md:pb-12 lg:pt-8 lg:pb-14"
    >
      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="relative overflow-hidden rounded-tl-[36px] rounded-br-[36px] border border-midnight/10 bg-softwhite px-4 py-3 shadow-[12px_12px_28px_rgba(6,28,60,0.12),-10px_-10px_24px_rgba(255,255,255,0.92),inset_0_1px_0_rgba(255,255,255,0.95)] lg:px-6 lg:py-5">
          {/* Top electric edge accent */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-deepcyan via-electric to-midnight opacity-85"
          />

          {/* Subtle wavy electric trim on bottom-right corner */}
          <svg
            viewBox="0 0 180 120"
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-1 -right-1 h-20 w-32 opacity-70"
          >
            <defs>
              <linearGradient
                id="trustWavyCornerGrad"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#1095C0" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#0F4B73" stopOpacity="0.32" />
              </linearGradient>
            </defs>
            <path
              d="M 18 120 C 32 82, 72 96, 88 58 C 104 20, 144 34, 180 0 L 180 120 Z"
              fill="url(#trustWavyCornerGrad)"
            />
            <path
              d="M 18 120 C 32 82, 72 96, 88 58 C 104 20, 144 34, 180 0"
              stroke="#1095C0"
              strokeOpacity="0.45"
              strokeWidth="2"
              fill="none"
            />
          </svg>

          <ul className="relative z-10 grid grid-cols-1 divide-y divide-midnight/10 lg:grid-cols-5 lg:divide-x lg:divide-y-0">
            {ITEMS.map(({ icon: Icon, title }) => (
              <li
                key={title}
                className="group px-3 py-3 transition-colors duration-300 lg:px-4 lg:py-2"
              >
                <div className="flex items-center gap-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 lg:flex-col lg:gap-2.5 lg:text-center">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-tl-xl rounded-br-xl border border-electric/25 bg-bg text-electric shadow-[4px_4px_10px_rgba(6,28,60,0.09),-3px_-3px_8px_rgba(255,255,255,0.95)] transition-all duration-300 group-hover:scale-105 group-hover:border-electric group-hover:bg-electric group-hover:text-softwhite group-hover:shadow-[0_10px_20px_-6px_rgba(16,149,192,0.55)]">
                    <Icon className="size-4" strokeWidth={2} aria-hidden="true" />
                  </span>

                  <span className="font-display text-sm font-semibold text-midnight transition-colors duration-300 group-hover:text-deepcyan">
                    {title}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}