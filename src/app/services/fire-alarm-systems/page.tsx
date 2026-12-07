
import {
  Home,
  Building2,
  GraduationCap,
  Factory,
  ClipboardCheck,
  Sliders,
  Wrench,
  ShieldCheck,
  Flame,
  Siren,
  Cpu,
  BellRing,
  Zap,
} from "lucide-react";

import FeaturesGrid from "@/components/services/FeaturesGrid";
import InstallationWorkflow from "@/components/services/InstallationWorkflow";
import SectorsGrid from "@/components/services/SectorsGrid";
import WhyChooseUs, {
  type WhyChooseUsPoint,
} from "@/components/services/WhyChooseUs";

import CallToAction from "@/components/Universal/CallToAction";
import FaqSection from "@/components/Universal/FAQSection";
import ServiceHero from "@/components/Universal/servcicesHero";
import type { Metadata } from "next";

/* ==========================================================================
   SEO Metadata
   ========================================================================== */

export const metadata: Metadata = {
  title: "Fire Alarm System Installation in Lahore & Pakistan | Black Eyes",
  description:
    "Professional fire alarm system installation in Lahore and across Pakistan. Smoke and heat detectors, control panels, sounders, and instant phone alerts by Black Eyes Smart Technology.",
  keywords: [
    "fire alarm system Lahore",
    "fire alarm installation Pakistan",
    "smoke detector installation",
    "addressable fire alarm panel",
    "Black Eyes Smart Technology",
  ],
};

/* ==========================================================================
   Why Choose Us Points
   Icons are strings to keep Server Component props serializable.
   ========================================================================== */

const FIRE_ALARM_WHY_US_BULLETS: WhyChooseUsPoint[] = [
  { icon: "shieldCheck", label: "Zone & risk layout planning" },
  { icon: "flame", label: "Smoke & heat detector mix" },
  { icon: "siren", label: "Clear sirens & strobes" },
  { icon: "cpu", label: "Addressable panel clarity" },
  { icon: "bellRing", label: "Instant phone & SMS alerts" },
  { icon: "zap", label: "Backup battery & testing" },
];

/* ==========================================================================
   Fire Alarm Systems Page
   ========================================================================== */

export default function FireAlarmSystemsPage() {
  return (
    <main className="w-full bg-bg">
      {/* 1. Hero */}
      <ServiceHero
        image="/images/fire-alarm-system.jpg"
        imageAlt="Fire alarm system installed in a building"
        imagePosition="center"
        firstLine="Reliable"
        highlight="Fire Alarm"
        lastLine="Systems."
        description="Smoke and heat detection, loud alarms, and instant phone alerts, installed cleanly in homes, offices, schools, and factories across Lahore and Pakistan."
      />

      {/* 2. Where we install */}
      <SectorsGrid
        badge="Where We Install"
        title="Buildings We Protect"
        highlight="Across Pakistan"
        description="Every building has its own fire risks and exit routes. We plan detector placement and alarm coverage around your layout and your people."
        footerLabel="Custom Layout"
        sectors={[
          {
            icon: Home,
            title: "Homes & Apartments",
            description:
              "Smoke detectors in kitchens, bedrooms, and corridors, with a loud alarm that wakes the whole family.",
          },
          {
            icon: Building2,
            title: "Offices & Commercial Buildings",
            description:
              "Floor-by-floor detection with a central panel, so staff and security know exactly where a fire starts.",
          },
          {
            icon: GraduationCap,
            title: "Schools, Hospitals & Clinics",
            description:
              "Early warning for busy buildings, with clear alarms and manual call points on every floor and exit route.",
          },
          {
            icon: Factory,
            title: "Factories & Warehouses",
            description:
              "Heat and smoke detectors suited to dusty, high-ceiling spaces, plus alarms loud enough for noisy machine floors.",
          },
        ]}
      />
    <WhyChooseUs
        eyebrow="Why Choose BlackEyes Fire Safety"
        headingPrefix="Early Warning and"
        highlight="Dependable Alarms"
        headingSuffix="for Every Zone"
        description="Detector placement, sounders, control zones, and backup power are planned around room layouts, occupancy, and fast response."
        bullets={FIRE_ALARM_WHY_US_BULLETS}
        image="/images/service-image.png"
        imageAlt="Fire alarm and building safety system installation by Black Eyes"
        badgeText="Early Alert Ready"
        ctaLabel="Request Fire Alarm Quote"
        ctaHref="/contact-us"
      />
      {/* 3. Installation process */}
      <InstallationWorkflow
        title="How We Install Your"
        highlight="Fire Alarm"
        badge="4-Step Process"
        description="We visit your site, plan every detector and alarm, install with neat cabling, and test the whole system with you before we hand it over."
        steps={[
          { icon: ClipboardCheck, label: "Site Visit & Fire Risk Check" },
          { icon: Sliders, label: "Detector & Panel Layout Plan" },
          { icon: Wrench, label: "Neat Cabling & Device Installation" },
          { icon: ShieldCheck, label: "Full System Test & Handover" },
        ]}
      />

      {/* 4. Features */}
      <FeaturesGrid
        badge="Detectors & Alarm Hardware"
        title="Built to Warn You"
        highlight="Early and Clearly"
        description="We install quality detectors, control panels, and alarms that react fast, stay reliable, and are simple for your team to use."
        features={[
          {
            icon: Flame,
            title: "Smoke & Heat Detection",
            description:
              "Smoke detectors for rooms and corridors, and heat detectors for kitchens and dusty areas, to cut false alarms.",
          },
          {
            icon: Siren,
            title: "Loud Sounders & Flashing Strobes",
            description:
              "Clear sirens and bright strobe lights make sure everyone notices the alarm, even in noisy or crowded areas.",
          },
          {
            icon: Cpu,
            title: "Smart Control Panel",
            description:
              "Addressable panels show the exact detector that triggered, so your team goes straight to the right spot.",
          },
          {
            icon: BellRing,
            title: "Instant Phone & SMS Alerts",
            description:
              "Get a call or message on your phone the moment the alarm goes off, even when nobody is in the building.",
          },
          {
            icon: Zap,
            title: "Battery Backup for Power Cuts",
            description:
              "Built-in backup batteries keep the system running during load shedding and sudden power failures.",
          },
          {
            icon: Wrench,
            title: "Testing & Maintenance Support",
            description:
              "Regular checks and quick repairs keep detectors clean, batteries healthy, and the whole system ready.",
          },
        ]}
      />

      {/* 5. Why choose us */}

      {/* 6. Call to action */}
      <CallToAction />

      {/* 7. FAQ */}
      <FaqSection />
    </main>
  );
}
