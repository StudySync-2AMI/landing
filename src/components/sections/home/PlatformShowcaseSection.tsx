"use client";

import React from "react";
import { LocalizedLink as Link } from "@/components/ui/navigation/LocalizedLink";
import { useLanguage } from "@/context/LanguageContext";
import { APP_URL } from "@/lib/siteConfig";
import { ArchivalStamp, Tape } from "@/ui";
import {
  BookOpen,
  MessageSquare,
  Bot,
  CalendarCheck2,
  Users,
  FileText,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const CARD_ICONS = [BookOpen, MessageSquare, Bot, CalendarCheck2, Users, FileText];

const CARD_ACCENTS = [
  "border-s-4 border-s-[#1E3A5F]",
  "border-s-4 border-s-[#265935]",
  "border-s-4 border-s-[#E86A46]",
  "border-s-4 border-s-[#A66A14]",
  "border-s-4 border-s-[#7E6B9B]",
  "border-s-4 border-s-[#1E3A5F]",
];

export function PlatformShowcaseSection() {
  const { dict } = useLanguage();
  const showcase = dict.platformShowcase;

  return (
    <section id="engines" className="relative space-y-8 scroll-mt-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl sm:text-4xl font-black text-[var(--ink-primary)]">
            {showcase.title}
          </h2>
          <p className="font-sans text-sm sm:text-base text-[var(--ink-secondary)] mt-1.5 max-w-2xl">
            {showcase.subtitle}
          </p>
        </div>
        <ArchivalStamp variant="oxford">{showcase.stamp}</ArchivalStamp>
      </div>

      {/* 6-Card Bento Grid of Actual StudySyncApp Features */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {showcase.cards.map((card, idx) => {
          const Icon = CARD_ICONS[idx % CARD_ICONS.length];
          const accentBorder = CARD_ACCENTS[idx % CARD_ACCENTS.length];

          return (
            <div
              key={card.id}
              className={`relative p-5 sm:p-6 rounded-xl border-2 border-[var(--border-paper)] bg-[var(--surface-card)] shadow-[4px_4px_0px_var(--shadow-anchor)] dark:shadow-[4px_4px_0px_#0A0D12] hover:-translate-y-1 transition-all flex flex-col justify-between gap-4 ${accentBorder}`}
            >
              {idx === 0 && <Tape color="yellow" rotation="slight-left" position="top-right" className="w-20 h-4" />}
              {idx === 2 && <Tape color="peach" rotation="slight-right" position="top-right" className="w-20 h-4" />}

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="w-9 h-9 rounded-lg bg-[var(--surface-subtle)] border-2 border-[var(--border-paper)] text-[var(--accent-oxford)] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="font-mono text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-[var(--surface-subtle)] border border-[var(--border-paper)]/30 text-[var(--ink-secondary)]">
                    {card.tag}
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-lg font-black text-[var(--ink-primary)] leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed mt-1.5">
                    {card.desc}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-dashed border-[var(--border-paper)]/25 flex items-center justify-between text-[11px] font-mono font-bold text-[var(--ink-muted)]">
                <span>{card.highlight}</span>
                <span className="text-[var(--accent-terracotta)]">0{idx + 1}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5 rounded-xl border-2 border-[var(--border-paper)] bg-[var(--surface-subtle)] shadow-[3px_3px_0px_var(--shadow-anchor)]">
        <p className="font-serif text-sm sm:text-base font-bold text-[var(--ink-primary)]">
          {showcase.ctaPrompt}
        </p>
        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="scrapbook-btn bg-[#E86A46] hover:bg-[#D45936] text-white border-2 border-[var(--border-paper)] shadow-[2.5px_2.5px_0px_var(--shadow-anchor)] text-xs sm:text-sm"
          >
            <span>{dict.hero.tryAppBtn}</span>
            <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
          </a>
          <Link
            href="/academics"
            className="scrapbook-btn bg-[var(--surface-card)] text-[var(--ink-primary)] hover:bg-[#FAF0CB] dark:hover:bg-[#E5BE54]/20 border-2 border-[var(--border-paper)] shadow-[2.5px_2.5px_0px_var(--shadow-anchor)] text-xs sm:text-sm"
          >
            <span>{showcase.moreBtn}</span>
            <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
          </Link>
        </div>
      </div>
    </section>
  );
}

