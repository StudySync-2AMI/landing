"use client";

import React from "react";
import { LocalizedLink as Link } from "@/components/ui/navigation/LocalizedLink";
import { useLanguage } from "@/context/LanguageContext";
import { ArchivalStamp, Tape, PaperClip, CornerPointer } from "@/ui";
import { Building2, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";

export function FinalCtaSection() {
  const { dict } = useLanguage();
  const cta = dict.finalCta;

  return (
    <section className="relative my-8 scroll-mt-24">
      <div className="relative rounded-2xl border-2 border-[var(--border-paper)] bg-[var(--surface-card)] p-6 sm:p-10 lg:p-12 shadow-[8px_8px_0px_var(--shadow-anchor)] overflow-hidden">
        {/* Washi tapes & clips pinning docket */}
        <div className="absolute -top-3 start-12 pointer-events-none">
          <Tape color="peach" rotation="slight-left" className="w-28 h-6" />
        </div>
        <div className="absolute -top-3 end-12 pointer-events-none">
          <PaperClip color="brass" size="md" />
        </div>

        {/* Archival Registrar Background Pattern */}
        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          <div className="flex justify-center">
            <ArchivalStamp variant="terracotta">{cta.stamp}</ArchivalStamp>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-black text-[var(--ink-primary)] leading-tight tracking-tight">
            {cta.title}
          </h2>

          <p className="font-sans text-sm sm:text-base md:text-lg text-[var(--ink-secondary)] max-w-2xl mx-auto leading-relaxed">
            {cta.subtitle}
          </p>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/signup"
              className="w-full sm:w-auto px-6 sm:px-8 py-3.5 rounded-xl border-2 border-[var(--border-paper)] bg-[var(--accent-terracotta)] text-white font-serif text-base sm:text-lg font-black shadow-[4px_4px_0px_var(--shadow-anchor)] hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_var(--shadow-anchor)] active:translate-y-0.5 transition-all flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <Building2 className="w-5 h-5" />
              <span>{cta.pilotBtn}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>

            <Link
              href="/signin"
              className="w-full sm:w-auto px-6 sm:px-8 py-3.5 rounded-xl border-2 border-[var(--border-paper)] bg-[var(--surface-subtle)] text-[var(--ink-primary)] font-serif text-base sm:text-lg font-bold shadow-[4px_4px_0px_var(--shadow-anchor)] hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_var(--shadow-anchor)] active:translate-y-0.5 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-5 h-5 text-[var(--accent-amber)]" />
              <span>{cta.studentBtn}</span>
            </Link>
          </div>

          {/* Institutional Guarantee & Security Footer */}
          <div className="pt-6 border-t-2 border-dashed border-[var(--border-paper)]/25 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-xs text-[var(--ink-secondary)]">
            <span className="flex items-center gap-1.5 font-mono font-bold text-[var(--accent-sage)]">
              <ShieldCheck className="w-4 h-4" />
              <span>{cta.guarantee}</span>
            </span>
          </div>

          <p className="font-handwriting text-xs sm:text-sm text-[var(--ink-muted)] flex items-center justify-center gap-1.5">
            <CornerPointer size="xs" />
            <span>{cta.note}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
