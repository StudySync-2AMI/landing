"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ArchivalStamp } from "@/ui/ArchivalStamp";
import { Tape } from "@/ui/Tape";
import {
  GraduationCap,
  BookMarked,
  Briefcase,
  ShieldCheck,
  Check,
} from "lucide-react";

const ROLE_ICONS = [GraduationCap, BookMarked, Briefcase, ShieldCheck];
const ROLE_ACCENTS = [
  "text-[#1E3A5F] dark:text-[#7AA2C7]",
  "text-[#265935] dark:text-[#7BB882]",
  "text-[#A66A14] dark:text-[#E2A03F]",
  "text-[#B84224] dark:text-[#E76F51]",
];

export function RolesSection() {
  const { dict } = useLanguage();
  const roles = dict.s3_roles.roles;

  return (
    <section id="roles" className="space-y-8 scroll-mt-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl sm:text-4xl font-black text-[var(--ink-primary)]">
            {dict.s3_roles.title}
          </h2>
          <p className="font-sans text-sm sm:text-base text-[var(--ink-secondary)] mt-1.5 max-w-2xl">
            {dict.s3_roles.subtitle}
          </p>
        </div>
        <ArchivalStamp variant="oxford">{dict.s3_roles.stamp}</ArchivalStamp>
      </div>

      {/* 2x2 Stakeholder Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {roles.map((role, idx) => {
          const Icon = ROLE_ICONS[idx % ROLE_ICONS.length];
          const iconColor = ROLE_ACCENTS[idx % ROLE_ACCENTS.length];
          const highlights = role.permissions.slice(0, 4);

          return (
            <div
              key={role.id}
              className="relative p-6 rounded-xl border-2 border-[var(--border-paper)] bg-[var(--surface-card)] shadow-[4px_4px_0px_var(--shadow-anchor)] dark:shadow-[4px_4px_0px_#0A0D12] flex flex-col justify-between gap-5"
            >
              {idx === 0 && <Tape color="yellow" rotation="slight-left" position="top-right" className="w-20 h-4" />}
              {idx === 1 && <Tape color="mint" rotation="slight-right" position="top-right" className="w-20 h-4" />}

              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-11 h-11 rounded-xl bg-[var(--surface-subtle)] border-2 border-[var(--border-paper)] flex items-center justify-center shrink-0 ${iconColor}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-black text-[var(--ink-primary)]">
                        {role.name}
                      </h3>
                      <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                        {role.enName}
                      </span>
                    </div>
                  </div>
                  <ArchivalStamp variant="amber">{role.badge}</ArchivalStamp>
                </div>

                <p className="text-xs sm:text-sm text-[var(--ink-secondary)] font-medium leading-relaxed">
                  {role.summary}
                </p>

                <ul className="space-y-2 pt-2 border-t border-dashed border-[var(--border-paper)]/25">
                  {highlights.map((perm, pIdx) => (
                    <li
                      key={pIdx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--ink-primary)]"
                    >
                      <Check className="w-4 h-4 text-[#265935] dark:text-[#7BB882] shrink-0 mt-0.5" />
                      <span className="leading-snug">{perm}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
