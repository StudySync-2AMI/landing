"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { APP_URL } from "@/lib/siteConfig";
import { ArchivalStamp, Tape } from "@/ui";
import { ArrowUpRight, Monitor, Smartphone } from "lucide-react";

export function FinalCtaSection() {
  const { dict } = useLanguage();
  const cta = dict.finalCta;

  return (
    <section id="get-app" className="relative my-8 scroll-mt-24">
      <div className="relative rounded-2xl border-2 border-[var(--border-paper)] bg-[var(--surface-card)] p-6 sm:p-10 shadow-[6px_6px_0px_var(--shadow-anchor)] dark:shadow-[6px_6px_0px_#0A0D12]">
        <Tape color="peach" rotation="slight-left" position="top-left" className="w-24 h-5" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Editorial Pitch */}
          <div className="lg:col-span-6 space-y-4">
            <ArchivalStamp variant="terracotta">{cta.stamp}</ArchivalStamp>
            <h2 className="font-serif text-3xl sm:text-4xl font-black text-[var(--ink-primary)] leading-tight tracking-tight">
              {cta.title}
            </h2>
            <p className="font-sans text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
              {cta.subtitle}
            </p>
            <p className="font-mono text-xs text-[var(--ink-muted)] pt-1">
              {cta.guarantee}
            </p>
          </div>

          {/* Right: Clean Two-Row Platform Access (No Nested Boxes) */}
          <div className="lg:col-span-6 lg:border-s-2 lg:border-dashed lg:border-[var(--border-paper)]/25 lg:ps-8 space-y-6">
            {/* Web Portal */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-serif text-lg font-black text-[var(--ink-primary)]">
                  <Monitor className="w-4 h-4 text-[#1E3A5F] dark:text-[#7AA2C7]" />
                  <span>{cta.webTitle}</span>
                </div>
                <span className="font-mono text-[10px] font-bold uppercase text-[var(--ink-muted)]">
                  {cta.webBadge}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                {cta.webDesc}
              </p>
              <a
                href={APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border-2 border-[var(--border-paper)] bg-[#E86A46] hover:bg-[#D45936] text-white font-serif text-sm font-black shadow-[3px_3px_0px_var(--shadow-anchor)] hover:-translate-y-0.5 active:translate-y-0.5 transition-all"
              >
                <span>{cta.webBtn}</span>
                <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
              </a>
            </div>

            <div className="border-t-2 border-dashed border-[var(--border-paper)]/20" />

            {/* Student Mobile App */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-serif text-lg font-black text-[var(--ink-primary)]">
                  <Smartphone className="w-4 h-4 text-[#265935] dark:text-[#7BB882]" />
                  <span>{cta.mobileTitle}</span>
                </div>
                <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-[#FAF0CB] dark:bg-[#E5BE54]/20 text-[#28231D] dark:text-[#FFEBA8] border border-[var(--border-paper)]/30">
                  {cta.mobileBadge}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                {cta.mobileDesc}
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border-2 border-[var(--border-paper)] bg-[var(--surface-subtle)] hover:bg-[#FAF0CB] dark:hover:bg-[#E5BE54]/20 text-[var(--ink-primary)] font-mono text-xs font-black shadow-[2.5px_2.5px_0px_var(--shadow-anchor)] hover:-translate-y-0.5 transition-all"
                >
                  <span>{cta.androidBtn}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
                </a>
                <a
                  href={APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border-2 border-[var(--border-paper)] bg-[var(--surface-subtle)] hover:bg-[#FAF0CB] dark:hover:bg-[#E5BE54]/20 text-[var(--ink-primary)] font-mono text-xs font-black shadow-[2.5px_2.5px_0px_var(--shadow-anchor)] hover:-translate-y-0.5 transition-all"
                >
                  <span>{cta.iosBtn}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
