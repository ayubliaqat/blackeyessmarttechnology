"use client";

import { Shield, ArrowRight } from "lucide-react";

import UniversalHero from "@/components/Universal/hero";
import ContactForm from "@/components/Contact/ContactForm";
import ContactInfoStrip from "@/components/Contact/ContactInfo";
import UniversalMeetingSection from "@/components/Universal/BookAMeeting";


export default function ContactPage() {
  return (
    <main className="overflow-x-clip bg-white text-[#061C3C]">
      <UniversalHero
        title="Let's talk"
        subtitle="Connect with our team for security, surveillance, networking, and smart automation solutions."
        primaryButton={{
          text: "Our Services",
          href: "/services",
          icon: ArrowRight,
        }}
        secondaryButton={{
          text: "About Us",
          href: "/about-us",
          icon: Shield,
        }}
      />

      <section
        id="contact"
        aria-label="Contact us"
        className="relative w-full bg-white py-12 sm:py-14 lg:py-16"
      >
        <div className="mx-auto w-full max-w-[1140px] space-y-6 px-5 sm:px-8 lg:space-y-8 lg:px-12">
          <ContactInfoStrip />
          <UniversalMeetingSection/>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}