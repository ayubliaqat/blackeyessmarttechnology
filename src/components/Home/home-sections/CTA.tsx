import Link from "next/link";
import { ArrowRight, ArrowUpRight, ShieldCheck, Sparkles } from "lucide-react";

/* ---------- Contact CTA ---------- */

export default function ContactCTA() {
  return (
    <section
      id="contact-cta"
      aria-labelledby="contact-cta-heading"
      className="relative w-full overflow-x-clip bg-bg pt-8 pb-14 md:pt-10 md:pb-20 lg:pt-12 lg:pb-24"
    >
      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="relative mx-auto max-w-5xl">
          {/* Solid electric circular shapes along the corners */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-5 top-8 z-0 size-24 rounded-full bg-electric"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-5 right-8 z-0 size-28 rounded-full bg-electric"
          />

          {/* Main neumorphic split container */}
          <div className="relative z-10 grid overflow-hidden rounded-tl-[36px] rounded-br-[36px] border border-midnight/10 bg-softwhite shadow-[14px_14px_34px_rgba(6,28,60,0.12),-10px_-10px_28px_rgba(255,255,255,0.9)] lg:grid-cols-12">
            {/* Left Half: Masked Electric / Deep Cyan Gradient Stage */}
            <div
              style={{
                maskImage:
                  "radial-gradient(circle at 88% 18%, transparent 0 42px, #000 43px), radial-gradient(circle at 14% 88%, transparent 0 54px, #000 55px)",
                WebkitMaskImage:
                  "radial-gradient(circle at 88% 18%, transparent 0 42px, #000 43px), radial-gradient(circle at 14% 88%, transparent 0 54px, #000 55px)",
              }}
              className="relative flex flex-col justify-between bg-gradient-to-br from-electric via-deepcyan to-midnight p-7 text-softwhite sm:p-9 lg:col-span-5 lg:p-10"
            >
              {/* Solid electric accent badge */}
              <div className="inline-flex w-fit items-center gap-2 rounded-pill bg-electric px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-softwhite shadow-[0_8px_20px_-6px_rgba(6,28,60,0.45)]">
                <span className="size-1.5 rounded-full bg-orange" />
                <ShieldCheck className="size-4" aria-hidden="true" />
                <span>Consultation</span>
              </div>

              <div className="my-7">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-softwhite/75">
                  TAILORED ARCHITECTURE
                </p>
                <p className="mt-2 font-display text-2xl font-semibold leading-tight text-softwhite sm:text-[1.7rem]">
                  Precision systems built around your space.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-softwhite/85">
                  Surveillance, smart access, networks, and site safety planned
                  as one unified setup.
                </p>
              </div>

              <div className="flex items-center gap-2.5 text-xs font-medium text-softwhite/90">
                <Sparkles className="size-4 text-softwhite" aria-hidden="true" />
                <span>On-site assessment &amp; clear system plan</span>
              </div>
            </div>

            {/* Right Half: Tactile Neumorphic Cream / Soft-White Stage */}
            <div className="relative flex flex-col justify-center bg-gradient-to-br from-softwhite via-bg to-softwhite p-7 sm:p-9 lg:col-span-7 lg:p-11">
              <h2
                id="contact-cta-heading"
                className="font-display text-[1.8rem] font-semibold leading-[1.15] tracking-[-0.02em] text-midnight sm:text-[2.2rem] lg:text-[2.45rem]"
              >
                Ready to enhance your{" "}
                <span className="text-electric">security?</span>
              </h2>

              <p className="mt-3.5 max-w-[48ch] text-[0.95rem] leading-relaxed text-fg-muted md:text-base">
                Whether you&apos;re securing your property or upgrading your
                space with smart technology, let&apos;s build a solution that
                works flawlessly for you.
              </p>

              {/* Neumorphic pill recessed strip + signature CTA buttons */}
              <div className="mt-7 flex flex-col items-stretch gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  href="/contact-us"
                  className="group/cta relative inline-flex h-12 items-center justify-center gap-2.5 overflow-hidden rounded-pill bg-electric px-7 text-sm font-semibold text-softwhite shadow-[6px_6px_16px_rgba(15,75,115,0.28),-3px_-3px_10px_rgba(255,255,255,0.85)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-deepcyan hover:shadow-[8px_8px_22px_rgba(15,75,115,0.38)] active:translate-y-0"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-softwhite/30 to-transparent transition-transform duration-700 ease-out group-hover/cta:translate-x-full"
                  />
                  <span className="relative z-10">Request a consultation</span>
                  <ArrowUpRight
                    className="relative z-10 size-4 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  href="/meeting"
                  className="group/sec inline-flex h-12 items-center justify-center gap-2 rounded-pill border border-midnight/10 bg-bg px-6 text-sm font-semibold text-midnight shadow-[5px_5px_12px_rgba(6,28,60,0.08),-5px_-5px_12px_rgba(255,255,255,0.9)] transition-all duration-300 hover:-translate-y-0.5 hover:border-electric/45 hover:text-deepcyan active:translate-y-0"
                >
                  <span>Book a meeting</span>
                  <ArrowRight
                    className="size-4 transition-transform duration-300 group-hover/sec:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}