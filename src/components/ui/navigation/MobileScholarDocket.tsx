"use client";

import React from "react";
import { LocalizedLink as Link } from "@/components/ui/navigation/LocalizedLink";
import { ArrowDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function MobileScholarDocket({ onClose }: { onClose: () => void }) {
  const { dict } = useLanguage();

  return (
    <Link
      href="/#get-app"
      onClick={onClose}
      className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg border-2 border-[var(--border-paper)] dark:border-[#E5BE54]/60 bg-[#FAF0CB] hover:bg-[#F5E5B0] dark:bg-[#E5BE54]/20 dark:hover:bg-[#E5BE54]/30 text-[#28231D] dark:text-[#FFEBA8] font-serif text-xs font-black shadow-[2px_2px_0px_var(--shadow-anchor)] hover:-translate-y-0.5 active:translate-y-0.5 transition-all text-center"
    >
      <span className="truncate">{dict.nav.tryApp}</span>
      <ArrowDown className="w-3.5 h-3.5 text-[var(--accent-terracotta)] shrink-0" />
    </Link>
  );
}
