"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

export function NotebookTabsNav() {
  const pathname = usePathname();
  const basePath = pathname.replace(/^\/(ar|en)(?=\/|$)/, "") || "/";
  const { dict, href } = useLanguage();
  const navTabs = dict.nav.tabs;

  const tabs = [
    {
      href: "/",
      label: navTabs.home,
      activeBg: "bg-[#FAF0CB] dark:bg-[#E5BE54]/20 text-[#28231D] dark:text-[#F9F7F1] border-[var(--border-paper)]",
      inactiveBg: "bg-[var(--surface-subtle)] text-[var(--ink-secondary)]",
      tag: "01",
    },
    {
      href: "/academics",
      label: navTabs.academics,
      activeBg: "bg-[#D8E2EC] text-[#132738] border-[var(--border-paper)]",
      inactiveBg: "bg-[var(--surface-subtle)] text-[var(--ink-secondary)]",
      tag: "02",
    },
    {
      href: "/attendance-safety",
      label: navTabs.attendance,
      activeBg: "bg-[#F8D6C0] text-[#4A1F0D] border-[var(--border-paper)]",
      inactiveBg: "bg-[var(--surface-subtle)] text-[var(--ink-secondary)]",
      tag: "03",
    },
    {
      href: "/intelligence",
      label: navTabs.intelligence,
      activeBg: "bg-[#E6E0F0] text-[#2F1F45] border-[var(--border-paper)]",
      inactiveBg: "bg-[var(--surface-subtle)] text-[var(--ink-secondary)]",
      tag: "04",
    },
    {
      href: "/ecosystem",
      label: navTabs.ecosystem,
      activeBg: "bg-[#D1E8D1] text-[#1E3A24] border-[var(--border-paper)]",
      inactiveBg: "bg-[var(--surface-subtle)] text-[var(--ink-secondary)]",
      tag: "05",
    },
    {
      href: "/privacy",
      label: navTabs.privacy,
      activeBg: "bg-[var(--surface-docket)] text-[var(--ink-primary)] border-[var(--border-paper)]",
      inactiveBg: "bg-[var(--surface-subtle)] text-[var(--ink-secondary)]",
      tag: "06",
    },
  ];

  return (
    <div className="w-full flex items-center gap-2 overflow-x-auto pb-1 mb-2 select-none no-print">
      {tabs.map((tab) => {
        const isActive = basePath === tab.href;
        return (
          <Link
            key={tab.href}
            href={href(tab.href)}
            className={cn(
              "relative px-4 py-2.5 rounded-t-xl font-bold text-xs transition-all whitespace-nowrap flex items-center gap-2 border-2",
              isActive
                ? cn(
                    tab.activeBg,
                    "shadow-[2px_-2px_0px_var(--shadow-anchor)] -mb-px z-10 scale-[1.02] origin-bottom font-black"
                  )
                : cn(
                    tab.inactiveBg,
                    "border-stone-400/40 dark:border-white/10 hover:text-[var(--ink-primary)] hover:bg-[var(--surface-card)]"
                  )
            )}
          >
            <span className="font-mono text-[10px] font-black opacity-80">{tab.tag}</span>
            <span className="font-serif text-xs sm:text-sm">{tab.label}</span>
          </Link>
        );
      })}
    </div>
  );
}
