"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Send, CheckCircle2 } from "lucide-react";

const SERVICES = [
  { value: "cctv", label: "CCTV Camera Installation" },
  { value: "access", label: "Access Control Systems" },
  { value: "smart", label: "Smart Home Automation" },
  { value: "alarms", label: "Security Alarms & Detection" },
  { value: "cabling", label: "Structured Cabling & Networking" },
  { value: "audio", label: "Public Address & Audio Systems" },
  { value: "commercial", label: "Commercial & Industrial Security" },
];

const fieldBase =
  "w-full rounded-tl-[14px] rounded-br-[14px] rounded-tr-[6px] rounded-bl-[6px] border border-[#061C3C]/20 bg-white px-4 py-3 text-base text-[#061C3C] placeholder-[#061C3C]/45 shadow-[inset_2px_2px_5px_rgba(6,28,60,0.08)] outline-none transition-colors focus:border-[#1095C0] sm:text-sm";

const labelBase = "mb-1.5 block text-xs font-semibold text-[#061C3C]";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // TODO: send the form data to your email / API here.
    // const data = Object.fromEntries(new FormData(e.currentTarget));

    setSubmitted(true);
  };

  return (
    <div className="relative mx-auto w-full max-w-3xl overflow-hidden rounded-tl-[36px] rounded-br-[36px] border border-[#061C3C]/15 bg-white shadow-[10px_12px_28px_rgba(6,28,60,0.1),-8px_-8px_20px_rgba(255,255,255,0.95)]">
      {/* Corner shapes (same as the service cards) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 110 110"
        fill="none"
        className="pointer-events-none absolute top-0 right-0 h-16 w-16 sm:h-20 sm:w-20"
      >
        <path d="M 38 0 L 110 0 L 110 72 Z" fill="#061C3C" />
        <path d="M 66 0 L 110 0 L 110 44 Z" fill="#1095C0" />
        <path d="M 90 0 L 110 0 L 110 20 Z" fill="#F97316" />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 64 64"
        fill="none"
        className="pointer-events-none absolute bottom-0 left-0 h-10 w-10 sm:h-12 sm:w-12"
      >
        <path d="M 0 22 L 0 64 L 42 64 Z" fill="#061C3C" />
        <path d="M 0 42 L 0 64 L 22 64 Z" fill="#1095C0" />
      </svg>

      <div className="relative z-10 px-6 pt-10 pb-12 text-[#061C3C] sm:px-10 sm:pt-12 sm:pb-14 lg:px-12">
        {submitted ? (
          <div
            role="status"
            aria-live="polite"
            className="flex min-h-[320px] flex-col items-center justify-center text-center"
          >
            <div className="mb-4 flex size-14 items-center justify-center rounded-tl-2xl rounded-br-2xl bg-[#1095C0]/15 text-[#1095C0]">
              <CheckCircle2 className="size-7" aria-hidden />
            </div>
            <h4 className="font-display text-lg font-semibold text-[#061C3C]">
              Message Sent <span className="text-[#E86E0A]">Successfully</span>
            </h4>
            <p className="mt-2 max-w-[36ch] text-sm leading-relaxed text-[#061C3C]/75">
              Thank you for reaching out. We will contact you soon.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className={labelBase}>
                  Your Name
                </label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  autoComplete="name"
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
                  name="email"
                  autoComplete="email"
                  required
                  placeholder="alex.morgan@example.com"
                  className={fieldBase}
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-phone" className={labelBase}>
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="contact-phone"
                  name="phone"
                  autoComplete="tel"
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
                  name="service"
                  defaultValue={SERVICES[0].value}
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
                name="message"
                rows={5}
                required
                placeholder="Tell us about your property and security requirements..."
                className={`${fieldBase} resize-none rounded-tl-[16px] rounded-br-[16px]`}
              />
            </div>

            <button
              type="submit"
              className="mt-3 inline-flex h-12 w-full items-center justify-center gap-2 rounded-tl-[18px] rounded-br-[18px] rounded-tr-[4px] rounded-bl-[4px] bg-[#E86E0A] px-5 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-[0_8px_20px_-6px_rgba(232,110,10,0.55)] transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Send Inquiry</span>
              <Send className="size-3.5" aria-hidden />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}