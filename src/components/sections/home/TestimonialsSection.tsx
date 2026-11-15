"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ArchivalStamp, Tape, PaperClip } from "@/ui";
import { Quote, GraduationCap, Award, Building2 } from "lucide-react";

export function TestimonialsSection() {
  const { dict } = useLanguage();
  const t = dict.testimonials;

  const roleIcons: Record<string, React.ElementType> = {
    dean: Building2,
    professor: Award,
    student: GraduationCap,
    registrar: Building2,
  };

  const rotations = ["-rotate-1", "rotate-1", "-rotate-0.5", "rotate-0.5"];

  return (
    <section className="space-y-8 scroll-mt-24">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl sm:text-4xl font-black text-[var(--ink-primary)]">
            {t.title}
          </h2>
          <p className="font-mono text-xs sm:text-sm text-[var(--ink-secondary)] mt-1.5 max-w-2xl">
            {t.subtitle}
          </p>
        </div>
        <ArchivalStamp variant="oxford">{t.stamp}</ArchivalStamp>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 pt-2">
        {t.items.map((item, idx) => {
          const IconComponent = roleIcons[item.id] || Award;
          const rotationClass = rotations[idx % rotations.length];

          return (
            <div
              key={item.id}
              className={`relative p-6 sm:p-7 rounded-xl border-2 border-[var(--border-paper)] bg-[var(--surface-card)] shadow-[4px_4px_0px_var(--shadow-anchor)] transition-all hover:-translate-y-1 hover:shadow-[6px_6px_0px_var(--shadow-anchor)] ${rotationClass}`}
            >
              {/* Decorative Washi Tape pinning the endorsement */}
              <div className="absolute -top-3.5 start-8 pointer-events-none">
                <Tape
                  color={idx === 0 ? "peach" : idx === 1 ? "yellow" : idx === 2 ? "mint" : "parchment"}
                  className="w-20 h-5"
                />
              </div>

              {/* Brass paperclip on corner */}
              <div className="absolute -top-3 end-6 pointer-events-none">
                <PaperClip color={idx % 2 === 0 ? "brass" : "silver"} size="sm" />
              </div>

              {/* Quote icon & badge */}
              <div className="flex items-center justify-between gap-2 mb-4 pt-1">
                <div className="w-8 h-8 rounded-lg bg-[var(--surface-subtle)] border border-[var(--border-paper)]/30 flex items-center justify-center text-[var(--accent-terracotta)]">
                  <Quote className="w-4 h-4 fill-current opacity-80" />
                </div>
                <span className="font-mono text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-[var(--surface-subtle)] border border-[var(--border-paper)]/30 text-[var(--ink-secondary)]">
                  {item.badge}
                </span>
              </div>

              {/* Testimonial Quote */}
              <p className="font-serif text-sm sm:text-base leading-relaxed text-[var(--ink-primary)] italic mb-6">
                &ldquo;{item.quote}&rdquo;
              </p>

              {/* Endorser Meta */}
              <div className="pt-4 border-t-2 border-dashed border-[var(--border-paper)]/25 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[var(--surface-subtle)] border-2 border-[var(--border-paper)] flex items-center justify-center shrink-0 text-[var(--accent-oxford)]">
                  <IconComponent className="w-4 h-4" />
                </div>
                <div className="overflow-hidden">
                  <h4 className="font-serif text-sm font-bold text-[var(--ink-primary)] truncate">
                    {item.name}
                  </h4>
                  <p className="font-mono text-xs text-[var(--ink-secondary)] truncate">
                    {item.role} • {item.institution}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
