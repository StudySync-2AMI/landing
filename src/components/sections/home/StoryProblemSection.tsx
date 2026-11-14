"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Tape, PaperClip, AnnotationPointer, ArchivalStamp } from "@/ui";
import { AlertCircle, CheckCircle2 } from "lucide-react";

export function StoryProblemSection() {
  const { dict } = useLanguage();
  const story = dict.homeStory;

  return (
    <section id="story" className="space-y-8 select-none">
      {/* Section Header */}
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl sm:text-4xl font-black text-[var(--ink-primary)]">
            {story.title}
          </h2>
          <p className="font-mono text-xs sm:text-sm text-[var(--ink-secondary)] mt-1">
            {story.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <p className="font-handwriting text-xl sm:text-2xl text-[var(--accent-terracotta)] -rotate-1 hidden sm:flex items-center gap-1.5">
            <AnnotationPointer size="sm" />
            <span>{story.annotation}</span>
          </p>
          <ArchivalStamp variant="amber">{story.stamp}</ArchivalStamp>
        </div>
      </div>

      {/* Two-Column Comparison Grid: Reality Before vs Solution After */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        {/* BEFORE: Traditional Fragmented Reality */}
        <div className="relative p-6 sm:p-8 rounded-2xl border-2 border-dashed border-[#C4432B]/40 dark:border-[#C4432B]/30 bg-[#FDF5F3] dark:bg-[#1E1617] shadow-[4px_4px_0px_var(--shadow-anchor)] dark:shadow-[4px_4px_0px_#0A0D12] -rotate-[0.4deg] flex flex-col justify-between">
          <PaperClip color="rose" className="start-8 -top-3.5" />

          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="px-2.5 py-1 rounded text-xs font-mono font-black uppercase tracking-wider bg-[#F9DDD8] text-[#8C2314] dark:bg-[#381B18] dark:text-[#FFA899] border border-[#C4432B]/30">
                {story.before.badge}
              </span>
              <AlertCircle className="w-5 h-5 text-[#C4432B]" />
            </div>

            <h3 className="font-serif text-xl sm:text-2xl font-black text-[#5C160C] dark:text-[#FFB8AB] mb-5">
              {story.before.title}
            </h3>

            <div className="space-y-4">
              {story.before.points.map((point, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl border border-[#C4432B]/20 bg-white/70 dark:bg-[#161011]/80 shadow-xs"
                >
                  <div className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#FCE5E1] dark:bg-[#2C1715] text-[#A62B17] dark:text-[#FF9B8A] font-mono text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <div>
                      <h4 className="font-serif font-bold text-sm text-[var(--ink-primary)] dark:text-[#F6DED9]">
                        {point.title}
                      </h4>
                      <p className="text-xs text-[var(--ink-secondary)] dark:text-[#D5BCB7] leading-relaxed mt-0.5">
                        {point.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AFTER: The Unified StudySync Experience */}
        <div className="relative p-6 sm:p-8 rounded-2xl border-2 border-[var(--border-paper)] dark:border-[#425948] bg-[#F2FAF4] dark:bg-[#132219] shadow-[5px_5px_0px_var(--shadow-anchor)] dark:shadow-[4px_4px_0px_#0A0D12] rotate-[0.4deg] flex flex-col justify-between">
          <Tape color="mint" rotation="slight-left" position="top-right" />

          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="px-2.5 py-1 rounded text-xs font-mono font-black uppercase tracking-wider bg-[#D3EED8] text-[#1B5E28] dark:bg-[#1E3B27] dark:text-[#97E5A8] border border-[#2E6F40]/30">
                {story.after.badge}
              </span>
              <CheckCircle2 className="w-5 h-5 text-[#2E6F40] dark:text-[#64D784]" />
            </div>

            <h3 className="font-serif text-xl sm:text-2xl font-black text-[#133F1D] dark:text-[#9EE5AF] mb-5">
              {story.after.title}
            </h3>

            <div className="space-y-4">
              {story.after.points.map((point, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl border border-[#2E6F40]/25 dark:border-[#386445] bg-white/80 dark:bg-[#15271C]/90 shadow-xs"
                >
                  <div className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#DCF3E1] dark:bg-[#1E3D27] text-[#1F6E2E] dark:text-[#8CE59E] font-mono text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                      ✓
                    </span>
                    <div>
                      <h4 className="font-serif font-bold text-sm text-[var(--ink-primary)] dark:text-[#EDFBF1]">
                        {point.title}
                      </h4>
                      <p className="text-xs text-[var(--ink-secondary)] dark:text-[#BEDBC4] leading-relaxed mt-0.5">
                        {point.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

