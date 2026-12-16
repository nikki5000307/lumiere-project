import type { Metadata } from "next";
import Certifications from "@/components/sections/story/Certifications";
import MeetArtisan from "@/components/sections/story/MeetArtisan";
import OriginStory from "@/components/sections/story/OriginStory";
import PurityPillars from "@/components/sections/story/PurityPillars";
import StoryCta from "@/components/sections/story/StoryCta";
import StoryHero from "@/components/sections/story/StoryHero";
import StoryTestimonials from "@/components/sections/story/StoryTestimonials";
import PurityToast from "@/components/story/PurityToast";

export const metadata: Metadata = { title: "Our Story & Purity" };

export default function StoryPage() {
  return (
    <div className="flex flex-col w-full">
      <PurityToast />
      <StoryHero />
      <OriginStory />
      <PurityPillars />
      <MeetArtisan />
      <Certifications />
      <StoryTestimonials />
      <StoryCta />
    </div>
  );
}
