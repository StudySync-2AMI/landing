"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ArchivalStamp, PaperClip, Tape } from "@/ui";
import { QrCode, ShieldAlert, FileCheck2, CheckCircle2, AlertTriangle } from "lucide-react";

export function AcademicSafetySection() {
  const { dict } = useLanguage();
  const safety = dict.academicSafety;

  const stepIcons = [QrCode, ShieldAlert, FileCheck2];

  return (
    <section id="safety" className="space-y-8 scroll-mt-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl sm:text-4xl font-black text-[var(--ink-primary)]">
            {safety.title}
          </h2>
          <p className="font-sans text-sm sm:text-base text-[var(--ink-secondary)] mt-1.5 max-w-2xl">
            {safety.subtitle}
          </p>
        </div>
        <ArchivalStamp variant="terracotta">{safety.stamp}</ArchivalStamp>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Left: 3 Clear Steps */}
        <div className="lg:col-span-6 space-y-3.5 flex flex-col justify-between">
          {safety.steps.map((step, idx) => {
            const Icon = stepIcons[idx % stepIcons.length];
            return (
              <div
                key={idx}
                className="p-4 sm:p-5 rounded-xl border-2 border-[var(--border-paper)] bg-[var(--surface-card)] shadow-[3px_3px_0px_var(--shadow-anchor)] dark:shadow-[3px_3px_0px_#0A0D12] flex items-start gap-3.5"
              >
                <div className="w-9 h-9 rounded-lg bg-[var(--surface-subtle)] border-2 border-[var(--border-paper)] text-[var(--accent-terracotta)] flex items-center justify-center shrink-0 mt-0.5">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] font-black uppercase text-[var(--ink-muted)]">
                      0{idx + 1}
                    </span>
                    <h3 className="font-serif text-base font-bold text-[var(--ink-primary)]">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed mt-1">
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Clean Course Attendance & Grades Ledger Snapshot */}
        <div className="lg:col-span-6">
          <div className="relative h-full p-5 sm:p-7 rounded-2xl border-2 border-[var(--border-paper)] bg-[var(--surface-card)] shadow-[5px_5px_0px_var(--shadow-anchor)] dark:shadow-[4px_4px_0px_#0A0D12] flex flex-col justify-between gap-5">
            <Tape color="mint" rotation="slight-left" position="top-left" className="w-24 h-5" />
            <PaperClip color="brass" size="sm" className="end-6 -top-3.5" />

            <div className="flex items-center justify-between gap-2 pt-1 border-b border-dashed border-[var(--border-paper)]/25 pb-3">
              <div>
                <h3 className="font-serif text-lg font-black text-[var(--ink-primary)]">
                  {safety.ledgerTitle}
                </h3>
                <p className="font-mono text-[11px] text-[var(--ink-muted)] mt-0.5">
                  {safety.ledgerSubtitle}
                </p>
              </div>
              <span className="font-mono text-[10px] font-black uppercase px-2.5 py-1 rounded bg-[#FAF0CB] dark:bg-[#E5BE54]/20 text-[#28231D] dark:text-[#FFEBA8] border border-[var(--border-paper)]/40">
                75% RULE
              </span>
            </div>

            <div className="space-y-3">
              {safety.courses.map((course) => {
                const isSafe = course.status === "safe";
                return (
                  <div
                    key={course.code}
                    className="p-3.5 rounded-xl border-2 border-[var(--border-paper)]/40 bg-[var(--surface-subtle)] flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-black text-[var(--accent-oxford)]">
                          {course.code}
                        </span>
                        <span className="font-serif text-sm font-bold text-[var(--ink-primary)] truncate">
                          {course.name}
                        </span>
                      </div>
                      <p className="font-mono text-[11px] text-[var(--ink-secondary)] mt-0.5">
                        {course.meta}
                      </p>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 text-[11px] font-mono font-black px-2.5 py-1 rounded-lg border shrink-0 ${
                        isSafe
                          ? "bg-[#D3EED8] dark:bg-[#1E3B27] text-[#1B5E28] dark:text-[#97E5A8] border-[#265935]/30"
                          : "bg-[#F8D6C0] dark:bg-[#E76F51]/20 text-[#8C2314] dark:text-[#FFA899] border-[#B84224]/30"
                      }`}
                    >
                      {isSafe ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : (
                        <AlertTriangle className="w-3.5 h-3.5" />
                      )}
                      <span>{course.badge}</span>
                    </span>
                  </div>
                );
              })}
            </div>

            <p className="font-mono text-[11px] text-[var(--ink-muted)] pt-2 border-t border-dashed border-[var(--border-paper)]/25">
              {safety.footerNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

