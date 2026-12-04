"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";

/* ==========================================================================
   Testimonials
   ========================================================================== */

const TESTIMONIALS = [
  {
    quote:
      "The installation was handled professionally from start to finish. Everything was carefully planned, the cables were hidden neatly, and the final setup exceeded our expectations. We can now check every camera from our phones, even when we are travelling.",
    name: "Muhammad Usman",
    role: "Home security, DHA Lahore",
    initials: "MU",
  },
  {
    quote:
      "A very professional experience. The team understood our requirements for the office and delivered a reliable security solution that works seamlessly. Access control for our staff is now simple, and we always know who has entered the building.",
    name: "Ayesha Khan",
    role: "Business owner, Gulberg",
    initials: "AK",
  },
  {
    quote:
      "Great attention to detail throughout the project. The lighting, curtains and cameras all work from one app, and the installation was clean, well organised and completed with care. Our home feels safer and much more comfortable.",
    name: "Bilal Ahmed",
    role: "Smart home, Johar Town",
    initials: "BA",
  },
  {
    quote:
      "From consultation to installation, the entire process was straightforward. They explained every option honestly, did not push unnecessary equipment, and we appreciated the quality of work and attention to detail on every camera position.",
    name: "Sana Fatima",
    role: "CCTV and surveillance, Bahria Town",
    initials: "SF",
  },
  {
    quote:
      "We needed a fire alarm and CCTV system for our factory floor, and the team planned it around our daily operations. The work finished on schedule, and their engineers answered every call during the first weeks without any delay.",
    name: "Hamza Qureshi",
    role: "Factory owner, Sundar Industrial Estate",
    initials: "HQ",
  },
  {
    quote:
      "Our shop had constant losses before we called BlackEyes. The new cameras cover every corner of the store, and the footage is clear even at night. Our staff feel confident, and the setup was done without closing the shop for a single day.",
    name: "Imran Sheikh",
    role: "Retail store, Liberty Market",
    initials: "IS",
  },
  {
    quote:
      "The video intercom and door entry system they installed at our building is excellent. Residents can see visitors clearly and let them in from their own homes. The team was polite, on time and respectful of our family throughout the work.",
    name: "Maryam Chaudhry",
    role: "Apartment building, Model Town",
    initials: "MC",
  },
  {
    quote:
      "They set up the networking and Wi-Fi for our whole office, along with sound systems for our meeting rooms. Everything is fast, stable and neatly labelled. Support after installation has been quick, and I would happily recommend them to others in Lahore.",
    name: "Faisal Mahmood",
    role: "Office network, Johar Town",
    initials: "FM",
  },
];

/* ==========================================================================
   Testimonials section
   ========================================================================== */

export default function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);

  const [edge, setEdge] = useState({
    atStart: true,
    atEnd: false,
  });

  /* ---------- Carousel position ---------- */

  const update = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const max = track.scrollWidth - track.clientWidth;

    setEdge({
      atStart: track.scrollLeft <= 4,
      atEnd: track.scrollLeft >= max - 4,
    });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    update();

    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      track.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;

    const card = track.querySelector<HTMLElement>("[data-card]");
    if (!card) return;

    const gap = window.innerWidth >= 1024 ? 24 : 20;
    track.scrollBy({
      left: direction * (card.offsetWidth + gap),
      behavior: "smooth",
    });
  };

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative w-full overflow-x-clip bg-bg pt-8 pb-14 md:pt-10 md:pb-20 lg:pt-12 lg:pb-24"
    >
      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Section heading */}
        <div className="mx-auto mb-8 flex max-w-[640px] flex-col items-center gap-2.5 text-center lg:mb-12">
          <span className="inline-flex items-center gap-2 rounded-pill border border-electric/25 bg-electric/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-deepcyan">
            <span className="size-1.5 rounded-full bg-orange" />
            Testimonials
          </span>

          <h2
            id="testimonials-heading"
            className="font-display text-[1.8rem] font-semibold leading-[1.15] tracking-[-0.02em] text-midnight sm:text-[2.25rem] lg:text-[2.6rem]"
          >
            Built on trust, backed by{" "}
            <span className="text-electric">experience</span>
          </h2>

          <p className="max-w-[54ch] text-[0.95rem] leading-relaxed text-fg-muted md:text-base">
            The experiences behind the technology. See what our clients value
            about working with BlackEyes.
          </p>
        </div>

        {/* Testimonial carousel */}
        <div className="relative">
          <div
            ref={trackRef}
            role="region"
            aria-roledescription="carousel"
            aria-label="Client testimonials"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") scrollByCard(1);
              if (event.key === "ArrowLeft") scrollByCard(-1);
            }}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 py-2 outline-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-5 lg:gap-6"
          >
            {TESTIMONIALS.map((item, index) => (
              <article
                key={item.name}
                data-card
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${TESTIMONIALS.length}`}
                className="group relative flex min-h-[340px] w-[86%] shrink-0 snap-start flex-col gap-5 overflow-hidden rounded-tl-[36px] rounded-br-[36px] border border-midnight/10 bg-softwhite p-6 shadow-[0_14px_34px_-20px_rgba(6,28,60,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-electric/45 hover:shadow-[0_22px_44px_-18px_rgba(16,149,192,0.22)] sm:w-[calc(50%-10px)] sm:p-7 lg:w-[calc(33.333%-16px)]"
              >
                {/* Top edge accent */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-deepcyan via-electric to-midnight opacity-75 transition-opacity duration-300 group-hover:opacity-100"
                />

                {/* Quote icon */}
                <span className="flex size-11 shrink-0 items-center justify-center rounded-tl-2xl rounded-br-2xl border border-electric/25 bg-electric/12 text-electric transition-colors duration-300 group-hover:bg-electric group-hover:text-softwhite">
                  <Quote size={18} strokeWidth={1.8} aria-hidden="true" />
                </span>

                {/* Testimonial */}
                <blockquote className="flex-1 text-[0.9rem] leading-[1.75] text-fg-muted">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>

                {/* Client information */}
                <div className="flex items-center gap-3.5 border-t border-midnight/10 pt-5">
                  <div
                    className="flex size-10 shrink-0 items-center justify-center rounded-full bg-midnight text-xs font-semibold text-softwhite transition-colors duration-300 group-hover:bg-electric"
                    aria-hidden="true"
                  >
                    {item.initials}
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-display text-sm font-semibold leading-snug text-midnight">
                      {item.name}
                    </h3>

                    <p className="mt-0.5 text-xs leading-snug text-fg-muted">
                      {item.role}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Desktop navigation */}
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={edge.atStart}
            aria-label="Previous testimonial"
            className="absolute -left-5 top-1/2 z-10 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full border border-midnight/10 bg-softwhite text-midnight shadow-md transition-all duration-300 hover:border-electric hover:bg-electric hover:text-softwhite disabled:pointer-events-none disabled:opacity-30 lg:flex"
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={edge.atEnd}
            aria-label="Next testimonial"
            className="absolute -right-5 top-1/2 z-10 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full border border-midnight/10 bg-softwhite text-midnight shadow-md transition-all duration-300 hover:border-electric hover:bg-electric hover:text-softwhite disabled:pointer-events-none disabled:opacity-30 lg:flex"
          >
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>

        {/* Mobile and tablet navigation */}
        <div className="mt-6 flex items-center justify-center gap-3 lg:hidden">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={edge.atStart}
            aria-label="Previous testimonial"
            className="flex size-11 items-center justify-center rounded-full border border-midnight/10 bg-softwhite text-midnight shadow-sm transition-all duration-300 hover:border-electric hover:bg-electric hover:text-softwhite disabled:pointer-events-none disabled:opacity-30"
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={edge.atEnd}
            aria-label="Next testimonial"
            className="flex size-11 items-center justify-center rounded-full border border-midnight/10 bg-softwhite text-midnight shadow-sm transition-all duration-300 hover:border-electric hover:bg-electric hover:text-softwhite disabled:pointer-events-none disabled:opacity-30"
          >
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}