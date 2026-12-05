import type { Metadata } from "next";
import { Calendar, Shield, ArrowRight } from "lucide-react";

import UniversalHero from "@/components/Universal/hero";
import MeetingScheduler from "@/components/Booking/MeetingScheduler";

export const metadata: Metadata = {
  title: "Book a Free Consultation | BlackEyes Smart Technology",
  description:
    "Schedule a free consultation for CCTV, home automation, networking, fire alarm, intercom and sound systems.",
};

export default function MeetingPage() {
  return (
    <main className="overflow-x-clip bg-white text-[#061C3C]">


      <section
        id="meeting-scheduler"
        aria-label="Meeting scheduler"
        className="w-full bg-white py-12 sm:py-16"
      >
        <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
          <div className="mb-6 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#049fe7]">
            <Calendar className="size-4 text-[#E86E0A]" aria-hidden="true" />
            <span>Consultation Schedule</span>
          </div>

          <MeetingScheduler />
        </div>
      </section>
    </main>
  );
}