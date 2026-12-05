import Link from "next/link";
import { ArrowRight, Calendar, type LucideIcon } from "lucide-react";

interface MeetingSectionProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  buttonText?: string;
  href?: string;
  icon?: LucideIcon;
}

export default function UniversalMeetingSection({
  eyebrow = "Schedule a Consultation",
  title = "Book a",
  description = "Plan your CCTV, access control, networking, fire alarm, intercom, sound, or smart automation setup with our technical team.",
  buttonText = "Book a Meeting",
  href = "/meeting",
  icon: ButtonIcon = Calendar,
}: MeetingSectionProps) {
  return (
    <section
      aria-label="Book a meeting"
      className="relative isolate w-full overflow-hidden bg-[#061C3C] py-12 text-white sm:py-14 lg:py-16"
    >
      {/* Subtle layered corner ribbon accents in orange, electric blue & cyan */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="
            absolute inset-x-0 top-1/2 -translate-y-1/2
            mx-auto h-48 w-[40rem] rounded-full
            bg-[#061C3C]/85 blur-2xl
          "
        />

        {/* Top-right angled corner cluster */}
        <svg
          viewBox="0 0 360 220"
          overflow="visible"
          fill="none"
          className="absolute -right-4 -top-4 h-auto w-40 opacity-90 sm:w-56 lg:w-64"
        >
          <path
            d="M 90 -16 L 380 -16 L 380 165 Q 380 186 358 186 L 245 186 Q 225 186 211 168 L 78 14 Q 64 -4 90 -16 Z"
            fill="#E86E0A"
            fillOpacity="0.32"
          />
          <path
            d="M 165 -12 L 376 -12 L 376 112 Q 376 130 356 130 L 278 130 Q 258 130 245 114 L 150 6 Q 138 -8 165 -12 Z"
            fill="#049fe7"
            fillOpacity="0.28"
          />
          <path
            d="M 120 -14 L 372 -14 L 372 142 Q 372 160 352 160 L 258 160 Q 240 160 226 144 L 106 8 Q 94 -8 120 -14 Z"
            stroke="#1095C0"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
        </svg>

        {/* Bottom-left angled corner cluster */}
        <svg
          viewBox="0 0 360 220"
          overflow="visible"
          fill="none"
          className="absolute -bottom-4 -left-4 h-auto w-40 -scale-100 opacity-90 sm:w-56 lg:w-64"
        >
          <path
            d="M 90 -16 L 380 -16 L 380 165 Q 380 186 358 186 L 245 186 Q 225 186 211 168 L 78 14 Q 64 -4 90 -16 Z"
            fill="#049fe7"
            fillOpacity="0.32"
          />
          <path
            d="M 165 -12 L 376 -12 L 376 112 Q 376 130 356 130 L 278 130 Q 258 130 245 114 L 150 6 Q 138 -8 165 -12 Z"
            fill="#E86E0A"
            fillOpacity="0.28"
          />
          <path
            d="M 120 -14 L 372 -14 L 372 142 Q 372 160 352 160 L 258 160 Q 240 160 226 144 L 106 8 Q 94 -8 120 -14 Z"
            stroke="#E86E0A"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1140px] flex-col items-center px-5 text-center sm:px-8 lg:px-12">
        <span
          className="
            inline-flex items-center gap-2
            rounded-full border border-[#049fe7]/35
            bg-[#049fe7]/15 px-3.5 py-1
            text-[11px] font-semibold uppercase
            tracking-[0.16em] text-[#1095C0]
          "
        >
          <span className="size-1.5 rounded-full bg-[#E86E0A]" />
          {eyebrow}
        </span>

        <h2
          className="
            mt-3 max-w-3xl
            font-display text-2xl font-bold
            leading-[1.15] tracking-tight text-white
            sm:text-3xl lg:text-4xl
          "
        >
          {title} <span className="text-[#E86E0A]">Meeting</span>
        </h2>

        <p
          className="
            mt-2.5 max-w-xl
            text-[12px] leading-relaxed text-white/80
            sm:text-[12px] lg:text-[12px]
          "
        >
          {description}
        </p>

        <div className="mt-5">
          <Link
            href={href}
            className="
              group/meet inline-flex h-11
              items-center justify-center gap-2.5
              rounded-tl-[18px] rounded-br-[18px]
              rounded-tr-[4px] rounded-bl-[4px]
              bg-[#E86E0A] px-6
              text-xs font-semibold uppercase
              tracking-[0.12em] text-white
              shadow-[0_10px_24px_-6px_rgba(232,110,10,0.65)]
              transition-all duration-300
              hover:-translate-y-0.5
              hover:bg-[#049fe7]
              hover:shadow-[0_10px_24px_-6px_rgba(4,159,231,0.65)]
            "
          >
            <ButtonIcon className="size-4 shrink-0" aria-hidden="true" />
            <span>{buttonText}</span>
            <ArrowRight
              className="size-4 shrink-0 transition-transform duration-300 group-hover/meet:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}