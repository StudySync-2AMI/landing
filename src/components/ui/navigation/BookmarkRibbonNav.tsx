"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import { BookmarkPaperclip } from "./BookmarkPaperclip";
import { BookOpen, GitBranch, ShieldAlert, Sparkles, Layers, BookMarked } from "lucide-react";

export type BookmarkKey = "overview" | "engines" | "safety" | "roles" | "intelligence" | "faq";

export interface BookmarkItem {
  key: BookmarkKey;
  href: string;
  icon: React.ElementType;
  ribbonColor: string;
  darkRibbonColor: string;
  textColor: string;
  romanNumeral: string;
}

export const BOOKMARKS: BookmarkItem[] = [
  { key: "overview", href: "#overview", icon: BookOpen, ribbonColor: "bg-[#D97736]", darkRibbonColor: "dark:bg-[#C06020]", textColor: "text-[#FFF6E9]", romanNumeral: "I" },
  { key: "engines", href: "#engines", icon: Layers, ribbonColor: "bg-[#2B4C7E]", darkRibbonColor: "dark:bg-[#3B66A3]", textColor: "text-[#EBF3FF]", romanNumeral: "II" },
  { key: "safety", href: "#safety", icon: ShieldAlert, ribbonColor: "bg-[#C4432B]", darkRibbonColor: "dark:bg-[#D9553B]", textColor: "text-[#FFF0ED]", romanNumeral: "III" },
  { key: "roles", href: "#roles", icon: GitBranch, ribbonColor: "bg-[#6A4786]", darkRibbonColor: "dark:bg-[#855CA6]", textColor: "text-[#F8F0FF]", romanNumeral: "IV" },
  { key: "intelligence", href: "#intelligence", icon: Sparkles, ribbonColor: "bg-[#2E6F40]", darkRibbonColor: "dark:bg-[#3D8F55]", textColor: "text-[#E8F8EC]", romanNumeral: "V" },
  { key: "faq", href: "#faq", icon: BookMarked, ribbonColor: "bg-[#333A44]", darkRibbonColor: "dark:bg-[#454E5B]", textColor: "text-[#F3F4F6]", romanNumeral: "VI" },
];

export function BookmarkRibbonNav({ className }: { className?: string }) {
  const pathname = usePathname();
  const { dict } = useLanguage();
  const [activeSection, setActiveSection] = useState<string>("overview");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    if (pathname !== "/") return;
    const ids = ["overview", "engines", "safety", "roles", "intelligence", "faq"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id);
        });
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: 0 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [pathname]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, key: string) => {
    if (pathname === "/") {
      const el = document.getElementById(key);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.pushState(null, "", `#${key}`);
        setActiveSection(key);
      }
    }
  };

  return (
    <nav aria-label="Academic Desktop Bookmark Ribbons" className={cn("relative flex items-start justify-center gap-2 lg:gap-3 select-none z-30", className)}>
      {BOOKMARKS.map((item, idx) => {
        const isActive = pathname === "/" ? activeSection === item.key : false;
        const isHovered = hoveredIdx === idx;
        const Icon = item.icon;
        const meta = dict.nav.bookmarks[item.key] || { title: item.key, code: "01" };
        const dest = pathname === "/" ? `#${item.key}` : `/#${item.key}`;

        return (
          <Link
            key={item.key}
            href={dest}
            onClick={(e) => handleNavClick(e, item.key)}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
            className="group relative focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-terracotta)]"
          >
            <BookmarkPaperclip
              color={isActive ? "brass" : "silver"}
              isSelected={isActive}
              isHovered={isHovered}
              className={cn("transition-opacity duration-200", isActive ? "opacity-100" : isHovered ? "opacity-90" : "opacity-0")}
            />

            <div
              style={{ clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 10px), 50% 100%, 0 calc(100% - 10px))" }}
              className={cn(
                "relative z-10 flex flex-col items-center justify-between pb-4 px-2.5 sm:px-3 w-[74px] sm:w-[86px] lg:w-[94px]",
                "transition-all duration-300 ease-out origin-top -mt-1.5 pt-3",
                item.ribbonColor, item.darkRibbonColor, item.textColor,
                "shadow-[0_4px_12px_rgba(0,0,0,0.22)] dark:shadow-[0_4px_18px_rgba(0,0,0,0.55)] border-x border-white/20 dark:border-white/10",
                isActive ? "h-[94px] scale-[1.03] shadow-[0_8px_24px_rgba(0,0,0,0.35)]" : isHovered ? "h-[78px] opacity-100 brightness-105" : "h-[64px] opacity-85 hover:opacity-100"
              )}
            >
              {isActive ? (
                <div className="w-full text-center mb-0.5">
                  <span className="font-mono text-[9px] font-black tracking-widest uppercase opacity-90 block">{meta.code}</span>
                </div>
              ) : (
                <div className="h-1" />
              )}
              <div className="my-0.5 shrink-0">
                <Icon className={cn("w-4 h-4 transition-transform", isActive ? "scale-115 drop-shadow-xs" : "scale-100")} />
              </div>
              <div className="w-full text-center shrink-0">
                <span className={cn("font-serif font-bold leading-tight tracking-tight block truncate px-0.5", isActive ? "text-xs font-black" : "text-[11px] sm:text-xs")}>
                  {meta.title}
                </span>
              </div>
            </div>
            <div className={cn("absolute -bottom-1 left-1/2 -translate-x-1/2 w-6 h-1.5 bg-black/25 blur-[2px] rounded-full pointer-events-none transition-opacity", isActive ? "opacity-80" : "opacity-30")} />
          </Link>
        );
      })}
    </nav>
  );
}

export { MobileBookEdgeSidebar as MobileBookmarkSidebar } from "./MobileBookEdgeSidebar";
