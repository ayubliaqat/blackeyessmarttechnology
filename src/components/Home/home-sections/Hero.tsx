import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative z-0 w-full bg-midnight">
      <div className="relative isolate flex min-h-[420px] w-full items-center overflow-hidden py-12 sm:min-h-[460px] md:min-h-[480px] md:py-10 lg:h-[clamp(480px,38vw,620px)] lg:min-h-0">
        {/* Phone: colors only, no image */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-gradient-to-b from-midnight via-midnight to-midnight md:hidden"
        />
        <div
          aria-hidden="true"
          className="absolute -top-24 left-1/2 -z-10 h-64 w-64 -translate-x-1/2 rounded-full bg-electric/25 blur-3xl md:hidden"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 left-1/2 -z-10 h-56 w-56 -translate-x-1/2 rounded-full bg-orange/15 blur-3xl md:hidden"
        />

        {/* Tablet and up: full-width image, no side gaps on any screen */}
        <Image
          src="/images/Home_banner_image.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 hidden object-cover object-[72%_center] md:block lg:object-right"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 hidden bg-gradient-to-b from-midnight/85 via-midnight/65 to-midnight/90 md:block lg:bg-gradient-to-r lg:from-midnight/80 lg:via-midnight/30 lg:to-transparent"
        />

        <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="mx-auto max-w-[560px] text-center md:mx-0 md:text-left">
            <h1 className="font-display text-[clamp(2.1rem,4.7vw,3.75rem)]! font-bold! leading-[1.1]! tracking-[-0.02em]!">
              <span className="block text-softwhite">Digital</span>
              <span className="relative mx-auto block w-fit text-orange md:mx-0">
                security
                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 12"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1 left-0 h-[6px] w-full md:h-[8px]"
                >
                  <path
                    d="M2 8 C 60 2, 160 2, 298 6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="block text-electric">you need.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-[48ch] text-[0.9375rem] font-normal leading-relaxed text-silver/80 md:mx-0 md:mt-6 md:text-base">
              Smart surveillance, biometric access control and advanced
              security systems that protect your people, property and business
              around the clock.
            </p>

            <div className="mt-6 flex flex-col items-center gap-3 min-[480px]:flex-row min-[480px]:justify-center md:mt-8 md:justify-start">
              <Link
                href="/contact"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-pill bg-orange px-6 text-sm font-medium whitespace-nowrap text-softwhite min-[480px]:w-auto lg:h-10"
              >
                Get a Quote
                <svg
                  aria-hidden="true"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>

              <Link
                href="/services"
                className="inline-flex h-11 w-full items-center justify-center rounded-pill border border-electric/40 px-6 text-sm font-medium whitespace-nowrap text-softwhite min-[480px]:w-auto lg:h-10"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}