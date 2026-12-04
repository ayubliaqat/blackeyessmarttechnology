import Link from "next/link";
import {
  ArrowRight,
  Check,
  Cctv,
  Home,
  Network,
  Flame,
  PhoneCall,
  Volume2,
} from "lucide-react";

const SERVICES = [
  {
    id: "cctv-surveillance",
    title: "CCTV Surveillance",
    href: "/services/cctv-surveillance",
    icon: Cctv,
    tag: "24/7 Vision",
    points: ["IP cameras", "Remote viewing", "Access control"],
  },
  {
    id: "home-automation",
    title: "Home Automation",
    href: "/services/home-automation",
    icon: Home,
    tag: "Smart Control",
    points: ["Lighting", "Climate", "Scenes"],
  },
  {
    id: "networking",
    title: "Networking",
    href: "/services/networking",
    icon: Network,
    tag: "Zero-Drop Core",
    points: ["Structured cabling", "Wi-Fi", "Secure access"],
  },
  {
    id: "fire-alarm-systems",
    title: "Fire Alarm Systems",
    href: "/services/fire-alarm-systems",
    icon: Flame,
    tag: "Early Detection",
    points: ["Detection", "Alarms", "Control panels"],
  },
  {
    id: "intercom-systems",
    title: "Intercom Systems",
    href: "/services/intercom-systems",
    icon: PhoneCall,
    tag: "Entry Verification",
    points: ["Video", "Audio", "Door entry"],
  },
  {
    id: "sound-systems",
    title: "Sound Systems",
    href: "/services/sound-systems",
    icon: Volume2,
    tag: "Zoned Audio",
    points: ["Background music", "Public address", "Multi-room"],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      aria-label="Services"
      className="relative w-full overflow-x-clip bg-bg pt-8 pb-14 md:pt-10 md:pb-20 lg:pt-12 lg:pb-24"
    >
      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Section heading */}
        <div className="mx-auto mb-10 flex max-w-[640px] flex-col items-center gap-3 text-center lg:mb-14">
          <span className="inline-flex items-center gap-2 rounded-pill border border-electric/25 bg-softwhite px-4 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-deepcyan shadow-[6px_6px_14px_rgba(6,28,60,0.08),-6px_-6px_14px_rgba(255,255,255,0.9)]">
            <span className="size-1.5 rounded-full bg-orange" />
            Our Services
          </span>

          <h2 className="font-display text-[1.8rem] font-semibold leading-[1.15] tracking-[-0.02em] text-midnight sm:text-[2.25rem] lg:text-[2.6rem]">
            Our Core <span className="text-electric">Security</span> Services
          </h2>

          <p className="max-w-[52ch] text-[0.95rem] leading-relaxed text-fg-muted md:text-base">
            Six disciplines, one accountable team. From the first site survey to
            round-the-clock support.
          </p>
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {SERVICES.map(
            ({ id, title, href, icon: Icon, tag, points }, index) => (
              <article
                key={id}
                id={id}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-tl-[36px] rounded-br-[36px] border border-midnight/10 bg-softwhite p-6 shadow-[12px_12px_28px_rgba(6,28,60,0.12),-10px_-10px_24px_rgba(255,255,255,0.92),inset_0_1px_0_rgba(255,255,255,0.95)] transition-all duration-300 hover:-translate-y-1.5 hover:border-electric/50 hover:shadow-[16px_18px_36px_rgba(6,28,60,0.16),-10px_-10px_26px_rgba(255,255,255,0.95),0_14px_32px_-12px_rgba(16,149,192,0.35),inset_0_0_0_1px_rgba(16,149,192,0.2)] xl:p-8"
              >
                {/* Curved LG-phone-style edge highlight */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-deepcyan via-electric to-midnight opacity-80 transition-opacity duration-300 group-hover:opacity-100"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 w-[2px] bg-gradient-to-b from-electric/35 via-transparent to-electric/25 opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                />

                {/* Top-right wavy electric corner accent */}
                <svg
                  viewBox="0 0 180 120"
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-1 -top-1 h-24 w-36 transition-transform duration-300 group-hover:scale-105"
                >
                  <defs>
                    <linearGradient
                      id={`wavyTopRightGrad-${id}`}
                      x1="100%"
                      y1="0%"
                      x2="0%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#0F4B73" stopOpacity="0.36" />
                      <stop offset="100%" stopColor="#1095C0" stopOpacity="0.14" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 18 0 C 34 38, 74 24, 90 62 C 106 100, 146 86, 180 120 L 180 0 Z"
                    fill={`url(#wavyTopRightGrad-${id})`}
                  />
                  <path
                    d="M 18 0 C 34 38, 74 24, 90 62 C 106 100, 146 86, 180 120"
                    stroke="#1095C0"
                    strokeOpacity="0.52"
                    strokeWidth="2.2"
                    fill="none"
                  />
                </svg>

                {/* Bottom-left wavy electric corner accent */}
                <svg
                  viewBox="0 0 180 120"
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1 -left-1 h-24 w-36 transition-transform duration-300 group-hover:scale-105"
                >
                  <defs>
                    <linearGradient
                      id={`wavyBottomLeftGrad-${id}`}
                      x1="0%"
                      y1="100%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#0F4B73" stopOpacity="0.34" />
                      <stop offset="100%" stopColor="#1095C0" stopOpacity="0.12" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 0 0 C 34 34, 74 20, 90 58 C 106 96, 146 82, 162 120 L 0 120 Z"
                    fill={`url(#wavyBottomLeftGrad-${id})`}
                  />
                  <path
                    d="M 0 0 C 34 34, 74 20, 90 58 C 106 96, 146 82, 162 120"
                    stroke="#1095C0"
                    strokeOpacity="0.48"
                    strokeWidth="2.2"
                    fill="none"
                  />
                </svg>

                <div className="relative z-10">
                  {/* Top row: Neumorphic icon badge + Tag + Number */}
                  <div className="mb-6 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="flex size-12 items-center justify-center rounded-tl-2xl rounded-br-2xl border border-electric/25 bg-bg text-deepcyan shadow-[5px_5px_12px_rgba(6,28,60,0.1),-4px_-4px_10px_rgba(255,255,255,0.95)] transition-all duration-300 group-hover:border-electric group-hover:bg-electric group-hover:text-softwhite group-hover:shadow-[0_10px_22px_-6px_rgba(16,149,192,0.55)]">
                        <Icon className="size-5" strokeWidth={2} />
                      </div>
                      <span className="rounded-pill border border-midnight/10 bg-bg px-3 py-1 text-[0.7rem] font-medium uppercase tracking-wider text-fg-muted shadow-[inset_2px_2px_5px_rgba(6,28,60,0.06),inset_-2px_-2px_5px_rgba(255,255,255,0.9)]">
                        {tag}
                      </span>
                    </div>

                    <span
                      className="font-display text-[1.875rem] font-semibold leading-none text-midnight/12 transition-colors duration-300 group-hover:text-electric/45"
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="mb-4 font-display text-lg font-semibold leading-snug text-midnight transition-colors duration-300 group-hover:text-deepcyan lg:text-[1.2rem]">
                    {title}
                  </h3>

                  {/* Service points */}
                  <ul className="mb-7 flex flex-col gap-2.5 border-t border-midnight/10 pt-4">
                    {points.map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-3 text-[0.9rem] leading-relaxed text-fg-muted transition-colors duration-300 group-hover:text-midnight/85"
                      >
                        <span
                          className="flex size-5 shrink-0 items-center justify-center rounded-full bg-electric/15 text-deepcyan shadow-[2px_2px_6px_rgba(6,28,60,0.08)] transition-all duration-300 group-hover:bg-electric group-hover:text-softwhite"
                          aria-hidden="true"
                        >
                          <Check className="size-3" strokeWidth={3} />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card action link */}
                <Link
                  href={href}
                  className="group/btn relative z-10 inline-flex h-10 w-full items-center justify-between overflow-hidden rounded-pill bg-electric px-5 text-sm font-semibold text-softwhite shadow-[6px_6px_14px_rgba(15,75,115,0.25),-3px_-3px_8px_rgba(255,255,255,0.85)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-deepcyan hover:shadow-[0_14px_28px_-6px_rgba(16,149,192,0.65)] active:translate-y-0 focus-visible:ring-2 focus-visible:ring-electric/50"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-softwhite/30 to-transparent transition-transform duration-700 ease-out group-hover/btn:translate-x-full"
                  />
                  <span className="relative z-10">View Details</span>
                  <ArrowRight
                    className="relative z-10 size-4 transition-transform duration-300 group-hover/btn:translate-x-1.5"
                    aria-hidden="true"
                  />
                </Link>
              </article>
            ),
          )}
        </div>

        {/* Bottom primary CTA */}
        <div className="mt-12 flex justify-center lg:mt-14">
          <Link
            href="/services"
            className="group/cta relative inline-flex h-12 items-center justify-center gap-2.5 overflow-hidden rounded-pill bg-electric px-7 text-sm font-semibold text-softwhite shadow-[8px_8px_20px_rgba(15,75,115,0.28),-4px_-4px_12px_rgba(255,255,255,0.9)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-deepcyan hover:shadow-[0_16px_34px_-6px_rgba(16,149,192,0.7)] active:translate-y-0"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-softwhite/30 to-transparent transition-transform duration-700 ease-out group-hover/cta:translate-x-full"
            />
            <span className="relative z-10">View All Services</span>
            <ArrowRight
              className="relative z-10 size-4 transition-transform duration-300 group-hover/cta:translate-x-1.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}