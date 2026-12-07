
import FeaturesGrid from "@/components/services/FeaturesGrid";
import InstallationWorkflow from "@/components/services/InstallationWorkflow";
import SectorsGrid from "@/components/services/SectorsGrid";
import WhyChooseUs from "@/components/services/WhyChooseUs";
import CallToAction from "@/components/Universal/CallToAction";
import FaqSection from "@/components/Universal/FAQSection";
import ServiceHero from "@/components/Universal/servcicesHero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Professional CCTV Surveillance & Security Systems in Lahore | Black Eyes",
  description:
    "Get enterprise-grade CCTV surveillance installations, 4K night vision cameras, and remote mobile monitoring across Lahore and Pakistan by Black Eyes Smart Technology.",
  keywords: [
    "CCTV installation Lahore",
    "security cameras Pakistan",
    "surveillance systems",
    "Black Eyes Smart Technology",
  ],
};

export default function CctvServicePage() {
  return (
    <div className="w-full bg-bg">
      <ServiceHero
        image="/images/camera_suveleliance.jpg"
        imageAlt="Professional CCTV surveillance system"
        imagePosition="78% center"
        firstLine="Professional"
        highlight="CCTV Surveillance"
        lastLine="Solutions."
        description="Enterprise-grade CCTV surveillance installations, 4K night vision cameras, and remote mobile monitoring across Lahore and Pakistan."
      />

      <SectorsGrid />
 <WhyChooseUs
        image="/images/service-image.png"
        imageAlt="Professional CCTV technician installing a surveillance camera"
      />
      <InstallationWorkflow />

      <FeaturesGrid />

      <CallToAction />

      <FaqSection />
    </div>
  );
}
