
import {
  Home,
  Building2,
  Briefcase,
  Hotel,
  ClipboardCheck,
  Sliders,
  Wrench,
  Smartphone,
  Lightbulb,
  Thermometer,
  Mic,
  Lock,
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
  title: "Smart Home Automation in Lahore & Pakistan | Black Eyes",
  description:
    "Control lights, AC, curtains, and door locks from your phone or voice. Smart home automation installation in Lahore and across Pakistan by Black Eyes Smart Technology.",
  keywords: [
    "home automation Lahore",
    "smart home Pakistan",
    "smart lighting installation",
    "voice control home",
    "Black Eyes Smart Technology",
  ],
};

/* ==========================================================================
   Why Choose Us Points
   Serializable icon names for Server Component compatibility
   ========================================================================== */

const HOME_AUTOMATION_WHY_US_BULLETS: WhyChooseUsPoint[] = [
  { icon: "cpu", label: "Smart device integration" },
  { icon: "zap", label: "Energy-saving automation" },
  { icon: "wrench", label: "Professional installation" },
  { icon: "shieldCheck", label: "Secure remote access" },
  { icon: "headphones", label: "Easy-to-use app setup" },
  { icon: "checkCircle", label: "Reliable everyday control" },
];

/* ==========================================================================
   Home Automation Page
   ========================================================================== */

export default function HomeAutomationPage() {
  return (
    <main className="w-full bg-bg">
      {/* 1. Hero */}
      <ServiceHero
        image="/images/home-automation.jpg"
        imageAlt="Smart home automation controlled from a phone"
        imagePosition="center"
        firstLine="Smart"
        highlight="Home Automation"
        lastLine="Made Simple."
        description="Control your lights, AC, curtains, and door locks from your phone or with your voice. Clean installation for homes and offices across Lahore and Pakistan."
      />

      {/* 2. Why Choose Us */}
      <WhyChooseUs
        eyebrow="Why Choose BlackEyes Automation"
        headingPrefix="Make Everyday Living"
        highlight="Smarter and Easier"
        headingSuffix=""
        description="Bring lighting, climate, curtains, and door controls together in one convenient system. We plan and install smart automation around your space, your routine, and the way you like to live."
        bullets={HOME_AUTOMATION_WHY_US_BULLETS}
        image="/images/home-automation.jpg"
        imageAlt="Smart home automation system with connected home controls"
        badgeText="Smart Living"
        ctaLabel="Explore Smart Solutions"
        ctaHref="/contact-us"
      />

      {/* 3. Where We Install */}
      <SectorsGrid
        badge="Where We Install"
        title="Spaces We Make Smart"
        highlight="Across Pakistan"
        description="Every home and workplace is used differently. We set up your smart controls around your daily routine, so everything feels natural to use."
        footerLabel="Made for You"
        sectors={[
          {
            icon: Home,
            title: "Homes & Villas",
            description:
              "Turn on lights, set the AC, and lock doors from your phone, from the sofa or from another city.",
          },
          {
            icon: Building2,
            title: "Apartments & Flats",
            description:
              "Compact smart setups for living rooms and bedrooms, with scenes like Movie Night and Good Night.",
          },
          {
            icon: Briefcase,
            title: "Offices & Workspaces",
            description:
              "Automatic lights, AC schedules, and meeting room controls that save power and keep the office comfortable.",
          },
          {
            icon: Hotel,
            title: "Hotels & Guest Houses",
            description:
              "Room controls for lights, AC, and curtains, so guests are comfortable and power isn't wasted in empty rooms.",
          },
        ]}
      />

      {/* 4. Installation Process */}
      <InstallationWorkflow
        title="How We Set Up Your"
        highlight="Smart Home"
        badge="4-Step Process"
        description="We learn how you live, plan the right devices, install them neatly, and then show your family how to use everything from the app."
        steps={[
          { icon: ClipboardCheck, label: "Home Walkthrough & Your Needs" },
          { icon: Sliders, label: "Smart Plan & Device Selection" },
          { icon: Wrench, label: "Neat Wiring & Device Installation" },
          { icon: Smartphone, label: "App Setup & Family Training" },
        ]}
      />

      {/* 5. Features */}
      <FeaturesGrid
        badge="Smart Home Features"
        title="Comfort, Control and"
        highlight="Lower Electricity Bills"
        description="Simple controls for the things you use every day, set up to work smoothly and easy for everyone at home to use."
        features={[
          {
            icon: Lightbulb,
            title: "Smart Lighting & Scenes",
            description:
              "Dim, switch, and schedule lights, or set one-touch scenes for evenings, guests, and bedtime.",
          },
          {
            icon: Thermometer,
            title: "AC, Fan & Curtain Control",
            description:
              "Cool the room before you reach home and open or close curtains with one tap or on a schedule.",
          },
          {
            icon: Mic,
            title: "Voice & Phone Control",
            description:
              "Control your home with your voice or from the app, whether you are inside or away.",
          },
          {
            icon: Lock,
            title: "Smart Door Locks & Security",
            description:
              "Lock and unlock doors remotely, share access with family, and get alerts when someone arrives.",
          },
          {
            icon: Zap,
            title: "Energy Saving Schedules",
            description:
              "Switch off forgotten lights and AC automatically, to help cut down your monthly electricity bill.",
          },
          {
            icon: Smartphone,
            title: "Control From Anywhere",
            description:
              "Check and control your home from anywhere with an internet connection, with one simple app for everything.",
          },
        ]}
      />

      {/* 6. Call to Action */}
      <CallToAction />

      {/* 7. FAQ */}
      <FaqSection />
    </main>
  );
}
