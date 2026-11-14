"use client";

import React from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/home/HeroSection";
import { PitchNoteSection } from "@/components/sections/home/PitchNoteSection";
import { StoryProblemSection } from "@/components/sections/home/StoryProblemSection";
import { InteractiveDrawerSection } from "@/components/sections/home/InteractiveDrawerSection";
import { RiskMatrixSection } from "@/components/sections/attendance-safety/RiskMatrixSection";
import { RolesSection } from "@/components/sections/home/RolesSection";
import { AcademicHeatmapSection } from "@/components/sections/home/AcademicHeatmapSection";
import { ObjectivesSection } from "@/components/sections/home/ObjectivesSection";
import { ChaptersDirectorySection } from "@/components/sections/home/ChaptersDirectorySection";
import { InteractiveDeskSection } from "@/components/sections/home/InteractiveDeskSection";

export function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-paper)] text-[var(--ink-primary)] selection:bg-[#FAF0CB] selection:text-[#28231D] paper-grain-overlay">
      <Header />

      {/* FULLSCREEN IMMERSIVE EDITORIAL STORYTELLING CANVAS */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-10 md:py-16 space-y-24 md:space-y-32">
        {/* ACT 1: Hook & One-Sentence Pitch */}
        <HeroSection />
        <PitchNoteSection />

        {/* ACT 2: Student Reality Story (The Problem vs. StudySync Solution) */}
        <StoryProblemSection />

        {/* ACT 3: The 4 Core Semester Engines */}
        <InteractiveDrawerSection />

        {/* ACT 4: Live Interactive Safety & 75% Deprivation Simulator */}
        <RiskMatrixSection />

        {/* ACT 5: The 4 Connected Campus Roles */}
        <RolesSection />

        {/* ACT 6: Daily Academic Momentum Heatmap */}
        <AcademicHeatmapSection />

        {/* ACT 7: 10 Strategic Objectives */}
        <ObjectivesSection />

        {/* ACT 8: Dedicated Deep-Dive Hubs */}
        <ChaptersDirectorySection />

        {/* ACT 9: Quick Study Notepad & Interactive Sandbox */}
        <InteractiveDeskSection />
      </main>

      <Footer />
    </div>
  );
}

export default function Home() {
  return <HomePage />;
}
