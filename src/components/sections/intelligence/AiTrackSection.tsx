"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ArchivalStamp, Tape, PaperClip } from "@/ui";
import { BrainCircuit, CheckCircle2, XCircle, Sparkles, Layers } from "lucide-react";

export function AiTrackSection() {
  const { dict } = useLanguage();
  const s = dict.s11_ai_track;

  const [approvals, setApprovals] = useState<Record<string, boolean>>({
    "Mobile Development": true,
    "Software Engineering": true,
    "Frontend Development": false,
    "Data Science": false,
  });

  const toggleApproval = (name: string) => {
    setApprovals((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  return (
    <section id="intelligence" className="space-y-8 scroll-mt-24 select-none">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl sm:text-4xl font-black text-[var(--ink-primary)]">
            {s.title}
          </h2>
          <p className="font-mono text-xs sm:text-sm text-[var(--ink-secondary)] mt-1.5 max-w-2xl">
            {s.subtitle}
          </p>
        </div>
        <ArchivalStamp variant="oxford">{s.stamp}</ArchivalStamp>
      </div>

      <div className="relative p-5 rounded-xl border-2 border-[var(--border-paper)] bg-[var(--surface-subtle)] shadow-[3px_3px_0px_var(--shadow-anchor)]">
        <div className="absolute -top-3.5 start-6 pointer-events-none">
          <Tape color="yellow" rotation="slight-left" className="w-20 h-5" />
        </div>
        <p className="font-sans text-xs sm:text-sm md:text-base leading-relaxed text-[var(--ink-secondary)]">
          {s.intro}
        </p>
        <div className="mt-2.5 font-mono text-xs font-bold text-[var(--accent-oxford)]">
          {s.modelType}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-6">
          <div className="relative p-5 sm:p-6 rounded-xl border-2 border-[var(--border-paper)] bg-[var(--surface-card)] shadow-[4px_4px_0px_var(--shadow-anchor)]">
            <div className="absolute -top-3 end-6 pointer-events-none">
              <PaperClip color="silver" size="sm" />
            </div>
            <h3 className="font-serif text-sm sm:text-base font-bold text-[var(--ink-primary)] mb-3 flex items-center gap-2">
              <Layers className="w-4 h-4 text-[var(--accent-amber)]" />
              <span>{s.featuresTitle}</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {s.features.map((feat, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-lg border border-[var(--border-paper)]/30 bg-[var(--surface-subtle)] flex items-center gap-2 text-xs font-mono font-semibold text-[var(--ink-secondary)]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-oxford)] shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative p-5 sm:p-6 rounded-xl border-2 border-[var(--border-paper)] bg-[var(--surface-card)] shadow-[4px_4px_0px_var(--shadow-anchor)]">
            <h3 className="font-serif text-sm sm:text-base font-bold text-[var(--ink-primary)] mb-2 flex items-center gap-2">
              <BrainCircuit className="w-4 h-4 text-[var(--accent-sage)]" />
              <span>{s.hitlTitle}</span>
            </h3>
            <p className="font-sans text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
              {s.hitlDesc}
            </p>
            <div className="mt-4 pt-3 border-t-2 border-dashed border-[var(--border-paper)]/25 font-mono text-[11px] text-[var(--ink-muted)]">
              {s.algorithms}
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative p-6 sm:p-7 rounded-2xl border-2 border-[var(--border-paper)] bg-[var(--surface-card)] shadow-[6px_6px_0px_var(--shadow-anchor)]">
            <div className="absolute -top-3.5 end-8 pointer-events-none">
              <Tape color="peach" rotation="slight-right" className="w-24 h-6" />
            </div>

            <div className="flex items-center justify-between gap-2 mb-4 pt-1">
              <h3 className="font-serif text-sm sm:text-base font-bold text-[var(--ink-primary)] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[var(--accent-amber)]" />
                <span>{s.demoTitle}</span>
              </h3>
              <ArchivalStamp variant="sage">{s.liveOutputStamp}</ArchivalStamp>
            </div>

            <div className="p-3 mb-4 rounded-lg border-2 border-[var(--border-paper)] bg-[var(--surface-subtle)] font-mono text-xs font-black text-[var(--accent-oxford)]">
              {s.demoCourse}
            </div>

            <div className="space-y-2.5">
              {s.tracks.map((tr) => {
                const isApproved = approvals[tr.name] ?? (tr.status === "approved");
                const isStrong = parseInt(tr.confidence) >= 70;
                const isPossible = parseInt(tr.confidence) >= 50 && parseInt(tr.confidence) < 70;

                return (
                  <div
                    key={tr.name}
                    className="p-3 sm:p-3.5 rounded-xl border-2 border-[var(--border-paper)] bg-[var(--surface-subtle)] flex items-center justify-between gap-3 shadow-[2px_2px_0px_var(--shadow-anchor)]"
                  >
                    <div>
                      <div className="font-serif text-sm font-bold text-[var(--ink-primary)]">
                        {tr.name}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span
                          className={`font-mono text-xs font-black ${
                            isStrong
                              ? "text-[var(--accent-sage)]"
                              : isPossible
                              ? "text-[var(--accent-amber)]"
                              : "text-[var(--ink-muted)]"
                          }`}
                        >
                          {tr.confidence}
                        </span>
                        <span className="font-mono text-[10px] text-[var(--ink-muted)]">
                          {isStrong ? "Strong" : isPossible ? "Possible" : "Weak"}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleApproval(tr.name)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border-2 border-[var(--border-paper)] shadow-[1.5px_1.5px_0px_var(--shadow-anchor)] hover:-translate-y-0.5 active:translate-y-0.5 transition-all flex items-center gap-1.5 cursor-pointer ${
                        isApproved
                          ? "bg-[#D1E8D1] dark:bg-[#265935]/40 text-[#1E3A24] dark:text-[#A7E8C4]"
                          : "bg-[var(--surface-card)] text-[var(--ink-muted)] hover:bg-[var(--surface-subtle)]"
                      }`}
                    >
                      {isApproved ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{s.approvedLabel}</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3.5 h-3.5" />
                          <span>{s.rejectedLabel}</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 pt-4 border-t-2 border-dashed border-[var(--border-paper)]/25 flex flex-wrap gap-3 text-[10px] font-mono text-[var(--ink-muted)]">
              {s.legend.map((lg, idx) => (
                <div key={idx} className="flex items-center gap-1.5">
                  <span
                    className={`w-2 h-2 rounded-full border border-[var(--border-paper)]/50 ${
                      idx === 0 ? "bg-[var(--accent-sage)]" : idx === 1 ? "bg-[var(--accent-amber)]" : "bg-[var(--ink-muted)]"
                    }`}
                  />
                  <span>{lg.label}: {lg.range}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
