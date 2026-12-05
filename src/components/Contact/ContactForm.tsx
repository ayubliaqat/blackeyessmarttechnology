"use client";

import { useState } from "react";
import Image from "next/image";
import { Send, CheckCircle2 } from "lucide-react";

const SERVICES = [
  { value: "cctv", label: "CCTV Camera Installation", image: "/images/services/cctv.jpg" },
  { value: "access", label: "Access Control Systems", image: "/images/services/access-control.jpg" },
  { value: "smart", label: "Smart Home Automation", image: "/images/services/smart-home.jpg" },
  { value: "alarms", label: "Security Alarms & Detection", image: "/images/services/alarms.jpg" },
  { value: "cabling", label: "Structured Cabling & Networking", image: "/images/services/networking.jpg" },
  { value: "audio", label: "Public Address & Audio Systems", image: "/images/services/audio.jpg" },
  { value: "commercial", label: "Commercial & Industrial Security", image: "/images/services/commercial.jpg" },
];

const fieldBase =
  "w-full rounded-tl-[14px] rounded-br-[14px] rounded-tr-[6px] rounded-bl-[6px] border border-[#061C3C]/20 bg-white px-4 py-2.5 text-[12px] text-[#061C3C] placeholder-[#061C3C]/45 shadow-[inset_2px_2px_5px_rgba(6,28,60,0.08)] outline-none focus:border-[#049fe7]";

const labelBase = "mb-1 block text-[11px] font-semibold text-[#061C3C]";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [service, setService] = useState(SERVICES[0].value);
  const activeService =
    SERVICES.find((x) => x.value === service) ?? SERVICES[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="mx-auto w-full max-w-5xl overflow-hidden rounded-tl-[36px] rounded-br-[36px] border border-[#061C3C]/15 bg-white shadow-[10px_12px_28px_rgba(6,28,60,0.1),-8px_-8px_20px_rgba(255,255,255,0.95)]">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: service image with wavy edge */}
        <div className="relative min-h-[220px] overflow-hidden bg-[#049fe7] sm:min-h-[260px] lg:col-span-5 lg:min-h-full">
          <Image
            key={activeService.image}
            src={activeService.image}
            alt={activeService.label}
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
            priority
          />

          <svg
            aria-hidden="true"
            viewBox="0 0 400 24"
            preserveAspectRatio="none"
            className="pointer-events-none absolute -bottom-px left-0 h-6 w-full lg:hidden"
          >
            <path
              d="M0 12 C50 0 100 24 150 12 S250 0 300 12 S350 24 400 12 V24 H0 Z"
              fill="#ffffff"
            />
          </svg>

          <svg
            aria-hidden="true"
            viewBox="0 0 40 400"
            preserveAspectRatio="none"
            className="pointer-events-none absolute -right-px top-0 hidden h-full w-10 lg:block"
          >
            <path
              d="M40 0 H20 C6 33 34 67 20 100 C6 133 34 167 20 200 C6 233 34 267 20 300 C6 333 34 367 20 400 H40 Z"
              fill="#ffffff"
            />
          </svg>
        </div>

        {/* Right: form */}
        <div className="bg-white p-6 text-[#061C3C] sm:p-8 lg:col-span-7 lg:p-10">
          {submitted ? (
            <div className="flex h-full min-h-[280px] flex-col items-center justify-center py-8 text-center">
              <div className="mb-3 flex size-12 items-center justify-center rounded-tl-2xl rounded-br-2xl bg-[#049fe7]/15 text-[#049fe7]">
                <CheckCircle2 className="size-6" aria-hidden="true" />
              </div>
              <h4 className="font-display text-base font-semibold text-[#061C3C]">
                Message Sent <span className="text-[#E86E0A]">Successfully</span>
              </h4>
              <p className="mt-1 max-w-[34ch] text-[12px] leading-relaxed text-[#061C3C]/75">
                Thank you for reaching out. We will contact you soon.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className={labelBase}>
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    required
                    placeholder="Alex Morgan"
                    className={fieldBase}
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className={labelBase}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    required
                    placeholder="alex.morgan@example.com"
                    className={fieldBase}
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-phone" className={labelBase}>
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="contact-phone"
                    placeholder="+92 300 0000000"
                    className={fieldBase}
                  />
                </div>
                <div>
                  <label htmlFor="contact-service" className={labelBase}>
                    Service Interest
                  </label>
                  <select
                    id="contact-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className={`${fieldBase} cursor-pointer`}
                  >
                    {SERVICES.map((x) => (
                      <option key={x.value} value={x.value}>
                        {x.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className={labelBase}>
                  Project Details / Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  placeholder="Tell us about your property and security requirements..."
                  className={`${fieldBase} resize-none rounded-tl-[16px] rounded-br-[16px]`}
                />
              </div>

              <button
                type="submit"
                className="mt-2 inline-flex h-11 w-full items-center justify-center gap-2 rounded-tl-[18px] rounded-br-[18px] rounded-tr-[4px] rounded-bl-[4px] bg-[#E86E0A] px-5 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-[0_8px_20px_-6px_rgba(232,110,10,0.55)]"
              >
                <span>Send Inquiry</span>
                <Send className="size-3.5" aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}