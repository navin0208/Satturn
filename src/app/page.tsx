"use client";

import HeroSection from "@/components/home/HeroSection";
import AboutPreview from "@/components/home/AboutPreview";
import SolutionsTabs from "@/components/home/SolutionsTabs";
import PollutantsGuard from "@/components/home/PollutantsGuard";
import SolutionsGrid from "@/components/home/SolutionsGrid";
import TechSection from "@/components/home/TechSection";
import DataPlatform from "@/components/home/DataPlatform";
import GlobalNetwork from "@/components/home/GlobalNetwork";
import Industries from "@/components/home/Industries";
import ProjectShowcase from "@/components/home/ProjectShowcase";
import CTASection from "@/components/home/CTASection";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen relative z-10 bg-background overflow-hidden">
      <HeroSection />
      
      {/* Introduction */}
      <AboutPreview />
      
      {/* What we make (Hardware) & What we defend against */}
      <PollutantsGuard />
      <SolutionsTabs />

      {/* Specific sensor matrices */}
      <SolutionsGrid />

      {/* Network & Software Core */}
      <TechSection />
      <DataPlatform />

      {/* Scale & Use Cases */}
      <GlobalNetwork />
      <Industries />
      <ProjectShowcase />

      {/* Conversion / Lead Gen */}
      <CTASection />
    </div>
  );
}
