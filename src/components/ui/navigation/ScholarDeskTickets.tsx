"use client";

import React from "react";
import { LocalizedLink as Link } from "@/components/ui/navigation/LocalizedLink";
import { ArrowDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function ScholarDeskTickets({ className = "" }: { className?: string }) {
  const { dict } = useLanguage();

  return (
    <Link
      href="/#get-app"
      className={`group flex items-center gap-1.5 px-2.5 py-1 rounded-md border-2 border-[var(--border-paper)] dark:border-[#4B5565] bg-[var(--surface-card)] dark:bg-[#18212D] text-[var(--ink-primary)] dark:text-[#F3EFE6] shadow-[2px_2px_0px_var(--shadow-anchor)] dark:shadow-[2px_2px_0px_#0A0D12] hover:-translate-y-0.5 active:translate-y-0.5 transition-all select-none shrink-0 cursor-pointer ${className}`}
      title={dict.nav.tryApp}
      aria-label={dict.nav.tryApp}
    >
      <ArrowDown className="w-3.5 h-3.5 text-[var(--accent-terracotta)] shrink-0 transition-transform group-hover:translate-y-0.5" />
      <span className="font-mono text-[11px] font-black uppercase tracking-wider whitespace-nowrap">
        {dict.nav.tryApp}
      </span>
    </Link>
  );
}
