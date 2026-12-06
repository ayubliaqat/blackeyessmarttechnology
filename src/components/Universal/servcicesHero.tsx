
import Image from "next/image";
import Link from "next/link";

type ServiceHeroProps = {
  image: string;
  imageAlt?: string;
  imagePosition?: string;

  firstLine: string;
  highlight: string;
  lastLine?: string;

  description: string;

  primaryText?: string;
  primaryHref?: string;

  secondaryText?: string;
  secondaryHref?: string;

  maxWidth?: string;
};

export default function ServiceHero({
  image,
  imageAlt = "",
  imagePosition = "78% center",
  firstLine,
  highlight,
  lastLine,
  description,
  primaryText = "Get a Quote",
  primaryHref = "/contact-us ",
  secondaryText = "Explore Services",
  secondaryHref = "/services",
  maxWidth = "560px",
}: ServiceHeroProps) {
  return (
    <section className="relative z-0 bg-midnight">
      <div className="relative isolate mx-auto flex min-h-[440px] w-full max-w-[1600px] items-start overflow-hidden pt-[32px] pb-[40px] md:min-h-[480px] md:pt-[40px] lg:h-[clamp(480px,38vw,620px)] lg:min-h-0 lg:pt-[56px] lg:pb-[40px]">

        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="(min-width: 1600px) 1600px, 100vw"
          className="object-cover"
          style={{ objectPosition: imagePosition }}
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-b from-midnight/85 via-midnight/65 to-midnight/90 lg:bg-gradient-to-r lg:from-midnight/70 lg:via-midnight/20 lg:to-transparent"
        />

        <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-16">
          <div style={{ maxWidth }}>
            <h1 className="font-display text-[clamp(2.1rem,4.7vw,3.75rem)]! font-bold! leading-[1.1]! tracking-[-0.02em]!">
              <span className="block text-softwhite">
                {firstLine}
              </span>

              <span className="relative block w-fit text-orange">
                {highlight}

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

              {lastLine && (
                <span className="block text-electric">
                  {lastLine}
                </span>
              )}
            </h1>

            <p className="mt-5 max-w-[48ch] text-[0.9375rem] font-normal leading-relaxed text-silver/80 md:mt-6 md:text-base">
              {description}
            </p>

            <div className="mt-6 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:items-center md:mt-8">
              <Link
                href={primaryHref}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-pill bg-orange px-6 text-sm font-medium whitespace-nowrap text-softwhite transition-colors hover:brightness-110 min-[480px]:w-auto lg:h-10"
              >
                {primaryText}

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
                href={secondaryHref}
                className="inline-flex h-11 w-full items-center justify-center rounded-pill border border-electric/40 px-6 text-sm font-medium whitespace-nowrap text-softwhite transition-colors hover:bg-electric/10 min-[480px]:w-auto lg:h-10"
              >
                {secondaryText}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
