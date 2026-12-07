
import {
  Home,
  Building2,
  Briefcase,
  GraduationCap,
  ClipboardCheck,
  Sliders,
  Wrench,
  ShieldCheck,
  Video,
  Volume2,
  Lock,
  Smartphone,
  Users,
  Eye,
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
  title: "Intercom & Video Door Phone Systems in Lahore | Black Eyes",
  description:
    "Video door phones and intercom systems for homes, apartments, offices, and schools in Lahore and across Pakistan. Installed by Black Eyes Smart Technology.",
  keywords: [
    "intercom system Lahore",
    "video door phone Pakistan",
    "apartment intercom installation",
    "office intercom system",
    "Black Eyes Smart Technology",
  ],
};

/* ==========================================================================
   Why Choose Us Points
   Serializable icon names for Server Component compatibility
   ========================================================================== */

const INTERCOM_WHY_US_BULLETS: WhyChooseUsPoint[] = [
  { icon: "shieldCheck", label: "Controlled visitor access" },
  { icon: "checkCircle", label: "Clear video and audio" },
  { icon: "cpu", label: "Reliable system integration" },
  { icon: "layers", label: "Single and multi-unit setups" },
  { icon: "headphones", label: "Simple everyday operation" },
  { icon: "wrench", label: "Professional installation" },
];

/* ==========================================================================
   Intercom Systems Page
   ========================================================================== */

export default function IntercomSystemsPage() {
  return (
    <main className="w-full bg-bg">
      {/* 1. Hero */}
      <ServiceHero
        image="/images/intercom-system.jpg"
        imageAlt="Video door phone intercom system at a building entrance"
        imagePosition="center"
        firstLine="Clear"
        highlight="Intercom Systems"
        lastLine="At Your Door."
        description="See and talk to visitors before you open the door. Video and audio intercom systems for homes, apartments, and offices across Lahore and Pakistan."
      />

      {/* 2. Why Choose Us */}
      <WhyChooseUs
        eyebrow="Why Choose BlackEyes Intercom Solutions"
        headingPrefix="Know Who's There"
        highlight="Stay in Control"
        headingSuffix="at Every Entrance"
        description="Make visitor communication easier and entry points more secure. We install video and audio intercom systems designed around your entrances, residents, staff, and everyday access needs."
        bullets={INTERCOM_WHY_US_BULLETS}
        image="/images/intercom-system.jpg"
        imageAlt="Video intercom system for secure visitor communication"
        badgeText="Smarter Entry Control"
        ctaLabel="Request an Intercom Quote"
        ctaHref="/contact-us"
      />

      {/* 3. Where We Install */}
      <SectorsGrid
        badge="Where We Install"
        title="Places That Need"
        highlight="Better Entry Control"
        description="Whether it's one gate or fifty flats, we plan your intercom around who needs to talk to whom, and how visitors reach them."
        footerLabel="Fitted to Your Entry"
        sectors={[
          {
            icon: Home,
            title: "Homes & Villas",
            description:
              "See who is at the gate from inside the house, and open it without walking outside.",
          },
          {
            icon: Building2,
            title: "Apartments & Societies",
            description:
              "One entrance panel connected to every flat, so each family can answer and let in their own visitors.",
          },
          {
            icon: Briefcase,
            title: "Offices & Reception Areas",
            description:
              "Staff-to-staff calling and a secure entrance, so only expected visitors reach your office floors.",
          },
          {
            icon: GraduationCap,
            title: "Schools, Clinics & Hospitals",
            description:
              "Quick calling between the gate, reception, and departments, with controlled access to restricted areas.",
          },
        ]}
      />

      {/* 4. Installation Process */}
      <InstallationWorkflow
        title="How We Install Your"
        highlight="Intercom"
        badge="4-Step Process"
        description="We check your entrances, plan the wiring and units, install everything neatly, and test every call with you before we leave."
        steps={[
          { icon: ClipboardCheck, label: "Entrance & Wiring Survey" },
          { icon: Sliders, label: "Unit & Panel Layout Plan" },
          { icon: Wrench, label: "Neat Cabling & Unit Installation" },
          { icon: ShieldCheck, label: "Call Testing & Handover" },
        ]}
      />

      {/* 5. Features */}
      <FeaturesGrid
        badge="Intercom Features"
        title="Know Who's There"
        highlight="Before You Open the Door"
        description="Clear video, clear sound, and simple controls that everyone in your home or office can use from day one."
        features={[
          {
            icon: Video,
            title: "HD Video Door Phone",
            description:
              "See your visitor on a clear screen, so you know who is at the door before you answer.",
          },
          {
            icon: Volume2,
            title: "Clear Two-Way Audio",
            description:
              "Talk to visitors without shouting, with clear sound even at a noisy gate or busy entrance.",
          },
          {
            icon: Lock,
            title: "Remote Door & Gate Unlock",
            description:
              "Open the door or gate with one button from inside, and keep it locked for everyone else.",
          },
          {
            icon: Smartphone,
            title: "Answer From Your Phone",
            description:
              "Get the call on your phone when you're out, so deliveries and guests are never missed.",
          },
          {
            icon: Users,
            title: "Multi-Unit & Staff Calling",
            description:
              "Connect many flats, rooms, or desks to one system, with easy calling between them.",
          },
          {
            icon: Eye,
            title: "Night View at the Door",
            description:
              "Cameras with night view show visitors clearly after dark, so you always feel safe answering.",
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
