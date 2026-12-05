import { Building2 } from "lucide-react";

/* ==========================================================================
   About page: Where We Are Located & Map View
   ========================================================================== */

const HEADING = "Where we are located";

export default function WhereWeAreLocated() {
  const words = HEADING.split(" ");
  const lastWord = words[words.length - 1];
  const leadingWords = words.slice(0, -1).join(" ");

  return (
    <section
      id="where-we-are-located"
      aria-label="Where we are located"
      className="relative w-full overflow-x-clip bg-white py-12 text-[#061C3C] sm:py-14 lg:py-16"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1140px] px-5 sm:px-8 lg:px-12">
        {/* Section heading */}
        <div className="mx-auto mb-8 max-w-2xl text-center lg:mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#049fe7]/35 bg-[#049fe7]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#061C3C]">
            <Building2 className="size-3.5 text-[#E86E0A]" aria-hidden="true" />
            <span>Headquartered in Lahore · Serving Nationwide</span>
          </div>

          <h2 className="mt-3 font-display text-[1.85rem] font-bold leading-[1.15] tracking-[-0.02em] text-[#061C3C] sm:text-[2.25rem] lg:text-[2.5rem]">
            {leadingWords}{" "}
            <span className="text-[#E86E0A]">{lastWord}</span>
          </h2>

          <p className="mx-auto mt-2.5 max-w-xl text-[12px] leading-relaxed text-[#061C3C]/75">
            Visit our corporate and engineering headquarters in Lahore, or
            schedule an on-site consultation across the country.
          </p>
        </div>

        {/* Full-Width Map Container */}
        <div className="relative overflow-hidden rounded-tl-[36px] rounded-br-[36px] border border-[#061C3C]/15 bg-white shadow-[10px_12px_28px_rgba(6,28,60,0.1),-8px_-8px_20px_rgba(255,255,255,0.95)]">
          <div className="h-[320px] w-full sm:h-[380px] lg:h-[430px]">
            <iframe
              title="Black Eyes Smart Technology Office Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3405.0!2d74.4!3d31.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zQmVkaWFuIFJvYWQsIExhaG9yZQ!5e0!3m2!1sen!2spk!4v1650000000000!5m2!1sen!2spk"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}