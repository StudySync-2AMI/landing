"use client";

import React, { useState, useEffect, useRef } from "react";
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
  const basePath = pathname.replace(/^\/(ar|en)(?=\/|$)/, "") || "/";
  const { dict, href } = useLanguage();
  const [activeSection, setActiveSection] = useState<string>("overview");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const isManualRef = useRef(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (basePath !== "/") return;
    const ids = ["overview", "engines", "safety", "roles", "intelligence", "faq"];
    let ticking = false;

    const onScroll = () => {
      if (isManualRef.current || ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const scrollAnchor = window.scrollY + 130;
        let current = ids[0];
        for (const id of ids) {
          const el = document.getElementById(id);
          if (el && scrollAnchor >= el.offsetTop) current = id;
        }
        setActiveSection(current);
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [basePath]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, key: string) => {
    if (basePath === "/") {
      const el = document.getElementById(key);
      if (el) {
        e.preventDefault();
        isManualRef.current = true;
        setActiveSection(key);
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        const targetPos = el.getBoundingClientRect().top + window.scrollY - 88;
        window.scrollTo({ top: targetPos, behavior: "smooth" });
        window.history.pushState(null, "", `#${key}`);
        timeoutRef.current = setTimeout(() => { isManualRef.current = false; }, 850);
      }
    }
  };

  return (
    <nav aria-label="Academic Desktop Bookmark Ribbons" className={cn("relative flex items-start justify-center gap-2 lg:gap-3 select-none z-30", className)}>
      {BOOKMARKS.map((item, idx) => {
        const isActive = basePath === "/" ? activeSection === item.key : false;
        const isHovered = hoveredIdx === idx;
        const Icon = item.icon;
        const meta = dict.nav.bookmarks[item.key] || { title: item.key, code: "01" };
        const dest = basePath === "/" ? `#${item.key}` : href(`/#${item.key}`);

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
                "relative z-10 flex flex-col items-center justify-between pb-4 px-2.5 sm:px-3 w-[74px] sm:w-[86px] lg:w-[94px] h-[92px] sm:h-[96px]",
                "transition-all duration-300 ease-out origin-top -mt-1 pt-2.5 will-change-transform border-x border-white/20 dark:border-white/10",
                item.ribbonColor, item.darkRibbonColor, item.textColor,
                isActive ? "translate-y-0 opacity-100 scale-[1.02] shadow-[0_8px_20px_rgba(0,0,0,0.3)]" : isHovered ? "-translate-y-1.5 opacity-95 shadow-[0_4px_12px_rgba(0,0,0,0.2)]" : "-translate-y-3.5 opacity-80 hover:opacity-95 shadow-[0_2px_8px_rgba(0,0,0,0.15)]"
              )}
            >
              <div className="w-full text-center h-3 flex items-center justify-center">
                <span className={cn("font-mono text-[9px] font-black tracking-widest uppercase transition-opacity duration-200 block", isActive ? "opacity-95" : "opacity-0")}>{meta.code}</span>
              </div>
              <div className="my-0.5 shrink-0">
                <Icon className={cn("w-4 h-4 transition-transform duration-200", isActive ? "scale-115 drop-shadow-xs" : "scale-100")} />
              </div>
              <div className="w-full text-center shrink-0">
                <span className={cn("font-serif font-bold leading-tight tracking-tight block truncate px-0.5 transition-all duration-200", isActive ? "text-xs font-black" : "text-[11px] sm:text-xs")}>{meta.title}</span>
              </div>
            </div>
            <div className={cn("absolute -bottom-1 left-1/2 -translate-x-1/2 w-6 h-1.5 bg-black/25 blur-[2px] rounded-full pointer-events-none transition-opacity duration-300", isActive ? "opacity-80" : "opacity-25")} />
          </Link>
        );
      })}
    </nav>
  );
}

export { MobileBookEdgeSidebar as MobileBookmarkSidebar } from "./MobileBookEdgeSidebar";
