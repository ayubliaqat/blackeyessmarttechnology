import {
  Home,
  Briefcase,
  UtensilsCrossed,
  GraduationCap,
  ClipboardCheck,
  Speaker,
  Wrench,
  Sliders,
  Volume2,
  Music,
  Mic,
  Film,
  Smartphone,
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
  title: "Sound Systems & Audio Installation in Lahore | Black Eyes",
  description:
    "Home theater, background music, conference room audio, and public address sound systems in Lahore and across Pakistan by Black Eyes Smart Technology.",
  keywords: [
    "sound system installation Lahore",
    "home theater Pakistan",
    "PA system installation",
    "background music system",
    "Black Eyes Smart Technology",
  ],
};

export default function SoundSystemsPage() {
  return (
    <main className="w-full bg-bg">
      {/* 1. Hero */}
      <ServiceHero
        image="/images/sound-system.jpg"
        imageAlt="Professional sound system speakers installed in a room"
        imagePosition="center"
        firstLine="Clear, Powerful"
        highlight="Sound Systems"
        lastLine="For Every Space."
        description="Home theaters, background music, and public address systems, installed and tuned properly for homes, offices, and venues across Lahore and Pakistan."
      />

      {/* 2. Where we install */}
      <SectorsGrid
        badge="Where We Install"
        title="Spaces We Fill With"
        highlight="Great Sound"
        description="Every room sounds different. We choose and place speakers to suit your space, so the sound is clear for everyone, not just near the speaker."
        footerLabel="Tuned to Your Room"
        sectors={[
          {
            icon: Home,
            title: "Homes & Home Theaters",
            description:
              "Cinema-style surround sound in your lounge, with music that follows you through the house.",
          },
          {
            icon: Briefcase,
            title: "Offices & Meeting Rooms",
            description:
              "Clear speakers and microphones, so everyone on a call or in the room hears every word.",
          },
          {
            icon: UtensilsCrossed,
            title: "Restaurants & Cafes",
            description:
              "Soft, even background music across the dining area, with separate volume for each zone.",
          },
          {
            icon: GraduationCap,
            title: "Schools, Halls & Mosques",
            description:
              "Public address systems that carry speech clearly to every corner, even in large halls.",
          },
        ]}
      />

      {/* 3. Installation process */}
      <InstallationWorkflow
        title="How We Install Your"
        highlight="Sound System"
        badge="4-Step Process"
        description="We listen to your space, plan the speakers and amplifiers, install with hidden wiring, and tune the sound until it's right."
        steps={[
          { icon: ClipboardCheck, label: "Room Visit & Sound Check" },
          { icon: Speaker, label: "Speaker & Amplifier Plan" },
          { icon: Wrench, label: "Hidden Wiring & Speaker Setup" },
          { icon: Sliders, label: "Sound Tuning & Handover" },
        ]}
      />

      {/* 4. Features */}
      <FeaturesGrid
        badge="Audio Features"
        title="Sound That's Clear,"
        highlight="Even and Easy to Control"
        description="Good speakers, correct placement, and simple controls, so your sound system sounds great and is easy for everyone to use."
        features={[
          {
            icon: Volume2,
            title: "Even Sound in Every Corner",
            description:
              "Speakers placed to spread sound evenly, so there are no loud spots or dead zones in the room.",
          },
          {
            icon: Music,
            title: "Multi-Room Background Music",
            description:
              "Play music in one room or all of them, with separate volume control for each area.",
          },
          {
            icon: Mic,
            title: "Microphones & PA Systems",
            description:
              "Wired and wireless microphones for meetings, classrooms, and events, with clear, steady speech.",
          },
          {
            icon: Film,
            title: "Home Theater Surround",
            description:
              "Surround speakers and a subwoofer give you deep bass and movie sound at home.",
          },
          {
            icon: Smartphone,
            title: "Phone & Bluetooth Control",
            description:
              "Play music and change volume from your phone, without extra remotes or complicated buttons.",
          },
          {
            icon: Speaker,
            title: "Hidden Ceiling & Wall Speakers",
            description:
              "Neat in-ceiling and in-wall speakers keep the room looking clean while the sound stays full.",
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