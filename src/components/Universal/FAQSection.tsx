"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";

/* ───────── Types ───────── */

export type FaqItem = { q: string; a: string };

type Cta = { label: string; href: string };

type Props = {
  items?: FaqItem[];
  eyebrow?: string;
  title?: string;
  description?: string;
  cta?: Cta | null;
  /** index to open on load, or null to start with all closed */
  defaultOpen?: number | null;
  allowMultiple?: boolean;
  /** Tailwind top offset for the sticky left column (match your header height) */
  stickyTop?: string;
  /** outputs FAQPage JSON-LD; enable on one section per page only */
  withSchema?: boolean;
  id?: string;
};

/* ───────── Default content ───────── */

export const DEFAULT_FAQS: FaqItem[] = [
  {
    q: "What happens during the free consultation?",
    a: "You pick a time online and we jump on a 30-minute call. We ask about your property, your concerns and your budget, then recommend the right systems. You get a clear plan and quote with no obligation.",
  },
  {
    q: "Which security services do you offer?",
    a: "CCTV, home automation, networking, fire alarm systems, intercom systems and sound systems, plus professional installation, 24/7 support and fully custom solutions.",
  },
  {
    q: "Do you work with both homes and businesses?",
    a: "Yes. We design and install systems for homes, offices, shops and larger commercial sites. Every setup is tailored to your layout, your risks and your budget.",
  },
  {
    q: "How much does a system cost?",
    a: "It depends on the size of your property and the equipment you choose. After the free consultation we give you a clear, itemised quote, so you know exactly what you are paying for before anything starts.",
  },
  {
    q: "Do you handle the installation, and how long does it take?",
    a: "Yes. Professional installation is part of our service, from planning through to setup. How long it takes depends on the size and complexity of the job, and we confirm the timeline in your quote.",
  },
  {
    q: "Will I get support after installation?",
    a: "Yes. We provide 24/7 support, so if anything needs attention after your system is live, our team is there to help.",
  },
];

/* ───────── Component ───────── */

export default function FaqSection({
  items = DEFAULT_FAQS,
  eyebrow = "FAQ",
  title = "Frequently Asked Questions",
  description = "Everything you need to know before booking your free security consultation. Can't find your answer? We're one call away.",
  cta = { label: "Book a Free Consultation", href: "/meeting" },
  defaultOpen = 0,
  allowMultiple = false,
  stickyTop = "lg:top-28",
  withSchema = false,
  id = "faq",
}: Props) {
  const uid = useId();
  const [open, setOpen] = useState<number[]>(
    defaultOpen === null ? [] : [defaultOpen],
  );

  function toggle(i: number) {
    setOpen((prev) => {
      if (prev.includes(i)) return prev.filter((x) => x !== i);
      return allowMultiple ? [...prev, i] : [i];
    });
  }

  const schema = withSchema
    ? JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }).replace(/</g, "\\u003c")
    : null;

  return (
    <section
      id={id}
      aria-labelledby={`${uid}-heading`}
      className="relative w-full overflow-x-clip bg-bg pt-4 pb-14 md:pt-6 md:pb-20 lg:pt-8 lg:pb-24"
    >
      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          {/* Left: sticky heading + text directly on warm cream */}
          <div className={`relative lg:sticky lg:self-start ${stickyTop}`}>
            {/* Solid electric circular accent with drop shadow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-5 -top-3 z-0 size-16 rounded-full bg-electric shadow-[0_14px_30px_-6px_rgba(16,149,192,0.55)]"
            />

            <div className="relative z-10 flex flex-col items-center text-center lg:items-start lg:text-left">
              <div className="mb-3.5 inline-flex items-center gap-2 rounded-pill border border-electric/25 bg-softwhite px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-deepcyan shadow-[0_6px_16px_-6px_rgba(6,28,60,0.12)]">
                <span className="size-1.5 rounded-full bg-orange" />
                <span>{eyebrow}</span>
              </div>

              <h2
                id={`${uid}-heading`}
                className="font-display text-[1.85rem] font-semibold leading-[1.15] tracking-[-0.02em] text-midnight drop-shadow-[0_2px_10px_rgba(6,28,60,0.06)] sm:text-[2.25rem] lg:text-[2.5rem]"
              >
                {title}
              </h2>

              <span
                aria-hidden="true"
                className="mx-auto mt-4 block h-[3px] w-12 rounded-full bg-gradient-to-r from-electric to-deepcyan shadow-[0_4px_12px_rgba(16,149,192,0.45)] lg:mx-0"
              />

              <p className="mx-auto mt-4 max-w-md text-[0.95rem] leading-relaxed text-fg-muted sm:text-base lg:mx-0">
                {description}
              </p>

              {cta && (
                <div className="mt-7 w-full sm:w-auto">
                  <Link
                    href={cta.href}
                    className="group/cta relative inline-flex h-11 w-full items-center justify-center gap-2.5 overflow-hidden rounded-pill bg-electric px-6 text-sm font-semibold text-softwhite shadow-[0_14px_30px_-6px_rgba(16,149,192,0.65),0_6px_14px_-4px_rgba(6,28,60,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-deepcyan hover:shadow-[0_20px_38px_-6px_rgba(16,149,192,0.78),0_10px_20px_-6px_rgba(6,28,60,0.3)] active:translate-y-0 sm:w-auto"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-softwhite/30 to-transparent transition-transform duration-700 ease-out group-hover/cta:translate-x-full"
                    />
                    <span className="relative z-10">{cta.label}</span>
                    <ArrowRight
                      className="relative z-10 size-4 transition-transform duration-300 group-hover/cta:translate-x-1.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Right: accordion */}
          <ul className="flex flex-col gap-4">
            {items.map((f, i) => {
              const isOpen = open.includes(i);
              const btnId = `${uid}-q-${i}`;
              const panelId = `${uid}-a-${i}`;

              return (
                <li
                  key={f.q}
                  className={`overflow-hidden rounded-tl-[28px] rounded-br-[28px] border transition-all duration-300 ${
                    isOpen
                      ? "border-electric bg-softwhite shadow-[0_24px_52px_-18px_rgba(16,149,192,0.45),0_12px_26px_-14px_rgba(6,28,60,0.25)]"
                      : "border-midnight/10 bg-softwhite shadow-[0_14px_32px_-20px_rgba(6,28,60,0.18),0_4px_12px_-6px_rgba(6,28,60,0.08)] hover:-translate-y-0.5 hover:border-electric/45 hover:shadow-[0_20px_42px_-18px_rgba(16,149,192,0.28),0_8px_18px_-10px_rgba(6,28,60,0.14)]"
                  }`}
                >
                  <h3 className="m-0 text-base">
                    <button
                      type="button"
                      id={btnId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(i)}
                      className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-semibold outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-electric/60 sm:px-6 sm:py-[1.125rem] sm:text-base ${
                        isOpen
                          ? "bg-electric text-softwhite shadow-[0_10px_24px_-8px_rgba(16,149,192,0.55)]"
                          : "text-midnight hover:text-deepcyan"
                      }`}
                    >
                      <span>{f.q}</span>
                      <span
                        className={`flex size-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                          isOpen
                            ? "bg-softwhite/20 text-softwhite shadow-inner"
                            : "bg-electric/12 text-deepcyan shadow-[0_4px_10px_-4px_rgba(16,149,192,0.3)]"
                        }`}
                      >
                        <ChevronDown
                          className={`size-4 transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    inert={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p className="bg-bg/80 px-5 py-4 text-sm leading-relaxed text-fg-muted shadow-[inset_0_8px_16px_-12px_rgba(6,28,60,0.16)] sm:px-6 sm:py-5 sm:text-[15px]">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: schema }}
        />
      )}
    </section>
  );
}