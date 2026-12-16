import type { Metadata } from "next";
import CandleCalculator from "@/components/how-its-made/CandleCalculator";
import DiyCta from "@/components/sections/how-its-made/DiyCta";
import GoldenRules from "@/components/sections/how-its-made/GoldenRules";
import HowHero from "@/components/sections/how-its-made/HowHero";
import PouringSteps from "@/components/sections/how-its-made/PouringSteps";
import ScienceStrip from "@/components/sections/how-its-made/ScienceStrip";
import WaxComparison from "@/components/sections/how-its-made/WaxComparison";

export const metadata: Metadata = { title: "How It's Made & DIY" };

export default function HowItsMadePage() {
  return (
    <div className="flex flex-col w-full">
      <ScienceStrip />
      <HowHero />
      <PouringSteps />
      <CandleCalculator />
      <WaxComparison />
      <GoldenRules />
      <DiyCta />
    </div>
  );
}
