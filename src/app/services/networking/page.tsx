import {
  Home,
  Briefcase,
  GraduationCap,
  Factory,
  ClipboardCheck,
  Sliders,
  Wrench,
  ShieldCheck,
  Wifi,
  Network,
  Server,
  Gauge,
  LifeBuoy,
} from "lucide-react";
import FeaturesGrid from "@/components/services/FeaturesGrid";
import InstallationWorkflow from "@/components/services/InstallationWorkflow";
import SectorsGrid from "@/components/services/SectorsGrid";
import CallToAction from "@/components/Universal/CallToAction";
import FaqSection from "@/components/Universal/FAQSection";
import ServiceHero from "@/components/Universal/servcicesHero";
import type { Metadata } from "next";

/* ==========================================================================
   SEO Metadata for Service Page
   ========================================================================== */
export const metadata: Metadata = {
  title: "Networking, Wi-Fi & Structured Cabling in Lahore | Black Eyes",
  description:
    "Office and home networking, Wi-Fi setup, LAN cabling, and server rack installation in Lahore and across Pakistan by Black Eyes Smart Technology.",
  keywords: [
    "networking services Lahore",
    "structured cabling Pakistan",
    "office Wi-Fi setup",
    "LAN cabling installation",
    "Black Eyes Smart Technology",
  ],
};

export default function NetworkingPage() {
  return (
    <main className="w-full bg-bg">
      {/* 1. Hero */}
      <ServiceHero
        image="/images/networking.jpg"
        imageAlt="Network cabling and server rack installation"
        imagePosition="center"
        firstLine="Fast, Stable"
        highlight="Networking"
        lastLine="Solutions."
        description="Strong Wi-Fi, clean cabling, and secure networks for offices, homes, and campuses, set up properly across Lahore and Pakistan."
      />

      {/* 2. Where we install */}
      <SectorsGrid
        badge="Where We Install"
        title="Networks We Build"
        highlight="Across Pakistan"
        description="A network should fit how many people use it, and how they use it. We plan the cabling, Wi-Fi, and equipment around your building and your team."
        footerLabel="Planned for You"
        sectors={[
          {
            icon: Briefcase,
            title: "Offices & IT Workspaces",
            description:
              "Reliable LAN and Wi-Fi for every desk and meeting room, with neat cabling and a tidy server rack.",
          },
          {
            icon: Home,
            title: "Homes & Villas",
            description:
              "Wi-Fi that reaches every room, floor, and garden, so streaming and video calls never drop.",
          },
          {
            icon: GraduationCap,
            title: "Schools & Campuses",
            description:
              "Wide Wi-Fi coverage and wired networks for classrooms, labs, and admin blocks.",
          },
          {
            icon: Factory,
            title: "Factories & Warehouses",
            description:
              "Tough cabling and long-range links that connect production floors, stores, and offices.",
          },
        ]}
      />

      {/* 3. Installation process */}
      <InstallationWorkflow
        title="How We Build Your"
        highlight="Network"
        badge="4-Step Process"
        description="We study your site and your needs, plan the network, install everything neatly, and test speed and coverage before we hand it over."
        steps={[
          { icon: ClipboardCheck, label: "Site Survey & Network Needs" },
          { icon: Sliders, label: "Network Design & Equipment Plan" },
          { icon: Wrench, label: "Neat Cabling & Equipment Setup" },
          { icon: ShieldCheck, label: "Speed Testing & Handover" },
        ]}
      />

      {/* 4. Features */}
      <FeaturesGrid
        badge="Network Features"
        title="A Network You Can"
        highlight="Depend On Every Day"
        description="Good equipment, clean installation, and sensible settings, so your internet stays fast and your team stays online."
        features={[
          {
            icon: Wifi,
            title: "Strong Wi-Fi in Every Room",
            description:
              "Access points placed to cover every corner, so you don't lose signal on stairs, upper floors, or far offices.",
          },
          {
            icon: Network,
            title: "Structured LAN Cabling",
            description:
              "Neatly routed and labeled cables, so faults are easy to find and the setup is simple to expand.",
          },
          {
            icon: Server,
            title: "Router, Switch & Server Rack",
            description:
              "Routers, switches, and servers mounted in a tidy rack, with clear labels and room to grow.",
          },
          {
            icon: ShieldCheck,
            title: "Firewall & Network Security",
            description:
              "Safe settings, protected Wi-Fi, and separate guest access, to keep your data and devices secure.",
          },
          {
            icon: Gauge,
            title: "Fast, Stable Speeds",
            description:
              "We test speed and coverage after installation, so you get the connection you pay your ISP for.",
          },
          {
            icon: LifeBuoy,
            title: "Fault Fixing & Support",
            description:
              "Quick help when the internet is slow or down, from checking cables to resetting equipment.",
          },
        ]}
      />

      {/* 5. Call to action */}
      <CallToAction />

      {/* 6. FAQ */}
      <FaqSection />
    </main>
  );
}