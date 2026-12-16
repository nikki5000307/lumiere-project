import type { Metadata } from "next";
import LabCustomizer from "@/components/home/LabCustomizer";
import CleanFunk from "@/components/sections/home/CleanFunk";
import GlowClub from "@/components/sections/home/GlowClub";
import HeroSection from "@/components/sections/home/HeroSection";
import Testimonials from "@/components/sections/home/Testimonials";
import TrustStrip from "@/components/sections/home/TrustStrip";
import WaxLineup from "@/components/sections/home/WaxLineup";

export const metadata: Metadata = { title: { absolute: "Lumière Candles — Sculptural Soy Candles" } };

export default function HomePage() {
  return (
    <div className="flex flex-col w-full">
      <HeroSection />
      <TrustStrip />
      <WaxLineup />
      <LabCustomizer />
      <CleanFunk />
      <Testimonials />
      <GlowClub />
    </div>
  );
}
