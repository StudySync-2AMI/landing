"use client";

import React from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/home/HeroSection";
import { PitchNoteSection } from "@/components/sections/home/PitchNoteSection";
import { StoryProblemSection } from "@/components/sections/home/StoryProblemSection";
import { InteractiveDrawerSection } from "@/components/sections/home/InteractiveDrawerSection";
import { AttendanceSection } from "@/components/sections/attendance-safety/AttendanceSection";
import { RiskMatrixSection } from "@/components/sections/attendance-safety/RiskMatrixSection";
import { RolesSection } from "@/components/sections/home/RolesSection";
import { AcademicHeatmapSection } from "@/components/sections/home/AcademicHeatmapSection";
import { AiTrackSection } from "@/components/sections/intelligence/AiTrackSection";
import { ObjectivesSection } from "@/components/sections/home/ObjectivesSection";
import { TestimonialsSection } from "@/components/sections/home/TestimonialsSection";
import { FaqSection } from "@/components/sections/home/FaqSection";
import { FinalCtaSection } from "@/components/sections/home/FinalCtaSection";
import { InteractiveDeskSection } from "@/components/sections/home/InteractiveDeskSection";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-paper)] text-[var(--ink-primary)] selection:bg-[#FAF0CB] selection:text-[#28231D] paper-grain-overlay">
      <Header />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-10 md:py-16 space-y-24 md:space-y-32">
        <HeroSection />
        <PitchNoteSection />
        <StoryProblemSection />
        <InteractiveDrawerSection />
        <AttendanceSection />
        <RiskMatrixSection />
        <RolesSection />
        <AcademicHeatmapSection />
        <AiTrackSection />
        <ObjectivesSection />
        <TestimonialsSection />
        <FaqSection />
        <FinalCtaSection />
        <InteractiveDeskSection />
      </main>

      <Footer />
    </div>
  );
}
