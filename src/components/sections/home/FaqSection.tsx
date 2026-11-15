"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ArchivalStamp, Tape } from "@/ui";
import { ChevronDown, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const { dict } = useLanguage();
  const faq = dict.faq;
  const [openId, setOpenId] = useState<string | null>(faq.items[0]?.id || null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="space-y-8 scroll-mt-24">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl sm:text-4xl font-black text-[var(--ink-primary)]">
            {faq.title}
          </h2>
          <p className="font-mono text-xs sm:text-sm text-[var(--ink-secondary)] mt-1.5 max-w-2xl">
            {faq.subtitle}
          </p>
        </div>
        <ArchivalStamp variant="sage">{faq.stamp}</ArchivalStamp>
      </div>

      <div className="relative rounded-2xl border-2 border-[var(--border-paper)] bg-[var(--surface-card)] p-5 sm:p-8 shadow-[6px_6px_0px_var(--shadow-anchor)] space-y-4">
        {/* Subtle decorative tape on top corner */}
        <div className="absolute -top-3.5 end-10 pointer-events-none">
          <Tape color="yellow" rotation="slight-right" className="w-24 h-6" />
        </div>

        {faq.items.map((item, idx) => {
          const isOpen = openId === item.id;
          const num = String(idx + 1).padStart(2, "0");

          return (
            <div
              key={item.id}
              className={cn(
                "rounded-xl border-2 border-[var(--border-paper)] transition-all",
                isOpen
                  ? "bg-[var(--surface-subtle)] shadow-[3px_3px_0px_var(--shadow-anchor)]"
                  : "bg-[var(--surface-card)] hover:bg-[var(--surface-subtle)]/50"
              )}
            >
              <button
                type="button"
                onClick={() => toggleItem(item.id)}
                aria-expanded={isOpen}
                className="w-full p-4 sm:p-5 flex items-center justify-between gap-4 text-start cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-terracotta)] rounded-xl"
              >
                <div className="flex items-center gap-3 sm:gap-4 overflow-hidden">
                  <span className="font-mono text-xs sm:text-sm font-black px-2 py-0.5 rounded bg-[var(--surface-card)] border border-[var(--border-paper)]/40 text-[var(--accent-terracotta)] shrink-0">
                    Q.{num}
                  </span>
                  <span className="font-serif text-base sm:text-lg font-bold text-[var(--ink-primary)]">
                    {item.question}
                  </span>
                </div>
                <div
                  className={cn(
                    "w-7 h-7 rounded-lg border border-[var(--border-paper)]/40 bg-[var(--surface-card)] flex items-center justify-center shrink-0 text-[var(--ink-secondary)] transition-transform duration-200",
                    isOpen && "rotate-180 text-[var(--accent-terracotta)]"
                  )}
                >
                  <ChevronDown className="w-4 h-4" />
                </div>
              </button>

              {isOpen && (
                <div className="px-4 sm:px-5 pb-5 pt-1 text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)] border-t border-dashed border-[var(--border-paper)]/20 mt-1">
                  <p className="ps-8 sm:ps-12 pt-3">{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
