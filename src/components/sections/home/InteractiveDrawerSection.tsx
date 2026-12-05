"use client";

import React, { useState } from "react";
import { LocalizedLink as Link } from "@/components/ui/navigation/LocalizedLink";
import { ArrowUpRight, BookOpen, ShieldCheck, Bot, Users, CheckCircle2, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { Tape, PaperClip, Highlighter, AnnotationPointer } from "@/ui";
import { useLanguage } from "@/context/LanguageContext";
import { APP_URL } from "@/lib/siteConfig";

const MODULE_ICONS = {
  attendance: BookOpen,
  risk: ShieldCheck,
  recommender: Bot,
  tools: Users,
};

const MODULE_ROUTES = {
  attendance: "/academics",
  risk: "/attendance-safety",
  recommender: "/intelligence",
  tools: "/ecosystem",
};

export function InteractiveDrawerSection() {
  const { dict } = useLanguage();
  const d = dict.interactiveDrawer;
  const moduleKeys = ["attendance", "risk", "recommender", "tools"] as const;
  type ModuleKey = (typeof moduleKeys)[number];

  const [activeKey, setActiveKey] = useState<ModuleKey>("attendance");
  const activeModule = d.modules[activeKey];
  const ActiveIcon = MODULE_ICONS[activeKey];

  return (
    <section id="engines" className="relative my-10 space-y-6 scroll-mt-24">
      {/* Section Header */}
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl sm:text-4xl font-black text-[var(--ink-primary)]">
            {d.title}
          </h2>
          <p className="font-mono text-xs sm:text-sm text-[var(--ink-secondary)] mt-1">
            {d.subtitle}
          </p>
        </div>

        <Link
          href="/ecosystem"
          className="font-handwriting text-xl sm:text-2xl text-[var(--accent-terracotta)] hover:underline inline-flex items-center gap-1 -rotate-1"
        >
          <span>{d.drawerLink}</span>
          <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Module Selector List */}
        <div className="lg:col-span-5 space-y-2.5">
          {moduleKeys.map((key) => {
            const isSelected = key === activeKey;
            const item = d.modules[key];
            const Icon = MODULE_ICONS[key];

            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveKey(key)}
                className={cn(
                  "w-full text-start p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer flex items-center justify-between gap-3",
                  isSelected
                    ? "bg-[var(--surface-card)] border-[var(--border-paper)] shadow-[3px_3px_0px_var(--shadow-anchor)] dark:shadow-[3px_3px_0px_#0A0D12] dark:border-[#E5BE54]/70"
                    : "bg-[var(--surface-subtle)]/70 border-transparent hover:border-[var(--border-paper)]/40 hover:bg-[var(--surface-card)]"
                )}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={cn(
                      "p-2 rounded-lg border shrink-0",
                      isSelected
                        ? "bg-[#FAF0CB] text-[#28231D] border-amber-600/35 dark:bg-[#E5BE54]/20 dark:text-[#F9F7F1] dark:border-[#E5BE54]/50"
                        : "bg-[var(--surface-card)] text-[var(--ink-secondary)] border-[var(--border-soft)]"
                    )}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-serif text-base font-bold text-[var(--ink-primary)] leading-tight truncate">
                      {item.title}
                    </h3>
                    <p className="font-mono text-[11px] text-[var(--ink-muted)] mt-0.5 truncate">
                      {item.category}
                    </p>
                  </div>
                </div>

                <ArrowUpRight
                  className={cn(
                    "w-4 h-4 text-[var(--ink-muted)] transition-transform shrink-0 rtl:-scale-x-100",
                    isSelected && "text-[var(--accent-terracotta)] translate-x-0.5 -translate-y-0.5 rtl:-translate-x-0.5"
                  )}
                />
              </button>
            );
          })}
        </div>

        {/* Selected Module Card */}
        <div className="lg:col-span-7 relative">
          <div className="relative rounded-xl border-2 border-[var(--border-paper)] bg-[var(--surface-card)] p-6 sm:p-8 shadow-[5px_5px_0px_var(--shadow-anchor)] dark:shadow-[4px_4px_0px_#0A0D12]">
            <Tape color="striped" rotation="slight-left" position="top-right" className="w-24 h-5" />
            <PaperClip color="brass" className="start-8 -top-3.5" />

            <p className="font-handwriting text-xl text-[var(--accent-terracotta)] -rotate-1 mb-1 flex items-center gap-1.5 pt-1">
              <AnnotationPointer size="sm" />
              <span>{activeModule.subtitle}</span>
            </p>

            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-[var(--surface-subtle)] border border-[var(--border-paper)]/40 text-[var(--accent-oxford)] shrink-0">
                <ActiveIcon className="w-4 h-4" />
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-black text-[var(--ink-primary)]">
                {activeModule.title}
              </h3>
            </div>

            <p className="text-sm sm:text-base text-[var(--ink-secondary)] font-medium leading-relaxed mt-3">
              {activeModule.description}
            </p>

            <div className="flex flex-wrap gap-2 mt-4">
              {activeModule.tags.map((tag: string, i: number) => (
                <Highlighter
                  key={tag}
                  color={i % 3 === 0 ? "yellow" : i % 3 === 1 ? "mint" : "peach"}
                  className="text-xs font-mono py-0.5 px-2"
                >
                  #{tag}
                </Highlighter>
              ))}
            </div>

            {/* Real Feature Highlights */}
            <div className="mt-6 p-4 rounded-lg border-2 border-[var(--border-paper)] bg-[var(--surface-subtle)] paper-grid">
              <div className="flex items-center justify-between mb-3 text-xs font-mono text-[var(--ink-muted)] border-b border-[var(--border-paper)]/20 pb-2">
                <span className="font-bold text-[var(--ink-secondary)]">{activeModule.diagramLabel}</span>
                <span className="text-[#265935] dark:text-[#7BB882] font-bold">● {d.activeSpec}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {activeModule.metrics.map((m: { label: string; value: string }, idx: number) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg bg-[var(--surface-card)] border border-[var(--border-paper)]/30 text-start"
                  >
                    <div className="flex items-center gap-1.5 font-serif text-xs sm:text-sm font-black text-[var(--ink-primary)]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#265935] dark:text-[#7BB882] shrink-0" />
                      <span>{m.value}</span>
                    </div>
                    <div className="text-[11px] font-sans text-[var(--ink-secondary)] mt-1 leading-snug">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Links */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="scrapbook-btn bg-[#E86A46] hover:bg-[#D45936] text-white border-2 border-[var(--border-paper)] shadow-[2.5px_2.5px_0px_var(--shadow-anchor)] text-xs sm:text-sm"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{dict.nav.tryApp}</span>
                  <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
                </a>

                <Link
                  href={MODULE_ROUTES[activeKey]}
                  className="scrapbook-btn bg-[#FAF0CB] dark:bg-[#E5BE54]/20 text-[#28231D] dark:text-[#F9F7F1] hover:bg-[#F5E5B0] dark:hover:bg-[#E5BE54]/30 border-2 border-[var(--border-paper)] shadow-[2.5px_2.5px_0px_var(--shadow-anchor)] text-xs sm:text-sm"
                >
                  <span>{d.openSpec}</span>
                  <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
                </Link>
              </div>

              <span className="font-mono text-xs text-[var(--ink-muted)]">
                {d.versionStamp}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
