"use client";

import React, { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import { BOOKMARKS } from "./BookmarkRibbonNav";
import { MobileRibbonItem } from "./MobileRibbonItem";
import { MobileScholarDocket } from "./MobileScholarDocket";
import { CornerPointer } from "../annotations/pointers/CornerPointer";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { SearchModal } from "@/components/layout/SearchModal";
import { ChevronLeft, ChevronRight, X, Search } from "lucide-react";

export function MobileBookEdgeSidebar() {
  const pathname = usePathname();
  const basePath = pathname.replace(/^\/(ar|en)(?=\/|$)/, "") || "/";
  const { language, dict, href } = useLanguage();
  const isArabic = language === "ar";
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("overview");
  const isManualRef = useRef(false);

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

  const currentBookmark = BOOKMARKS.find((b) => b.key === activeSection) || BOOKMARKS[0];
  const CurrentIcon = currentBookmark.icon;
  const currentMeta = dict.nav.bookmarks[currentBookmark.key] || { title: currentBookmark.key, code: "01" };

  const handleSelectSection = (key: string) => {
    setIsOpen(false);
    if (basePath === "/") {
      const el = document.getElementById(key);
      if (el) {
        isManualRef.current = true;
        setActiveSection(key);
        const targetPos = el.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: targetPos, behavior: "smooth" });
        window.history.pushState(null, "", `#${key}`);
        setTimeout(() => { isManualRef.current = false; }, 850);
      }
    }
  };

  return (
    <aside aria-label="Mobile Book Edge Navigation" className="lg:hidden select-none">
      <div className="fixed top-24 end-0 z-40 flex items-start">
        <button
          onClick={() => setIsOpen(true)}
          style={{
            clipPath: isArabic ? "polygon(0 0, 100% 0, calc(100% - 10px) 50%, 100% 100%, 0 100%)" : "polygon(0 0, 100% 0, 100% 100%, 0 100%, 10px 50%)",
            filter: "drop-shadow(2px 0 0 #3D352E) drop-shadow(-2px 0 0 #3D352E) drop-shadow(0 2px 0 #3D352E) drop-shadow(0 -2px 0 #3D352E) drop-shadow(-3px 4px 0 #3D352E)",
          }}
          className={cn("group relative flex items-center gap-2 py-2 ps-4 pe-3", currentBookmark.ribbonColor, currentBookmark.darkRibbonColor, currentBookmark.textColor, "transition-all active:scale-95 cursor-pointer")}
          title={dict.sidebar.openFolio}
        >
          <div className="flex items-center gap-1.5"><CurrentIcon className="w-4 h-4 drop-shadow-xs" /><span className="font-serif text-xs font-bold whitespace-nowrap">{currentMeta.title}</span></div>
          <div className="flex items-center text-xs opacity-90 animate-pulse">{isArabic ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}</div>
        </button>
      </div>

      {isOpen && (
        <>
          <div onClick={() => setIsOpen(false)} className="fixed inset-0 bg-black/60 backdrop-blur-xs z-[60] transition-opacity duration-200" />
          <div className="fixed inset-y-0 end-0 z-[70] flex items-stretch w-[295px] sm:w-[325px] max-w-[88vw] overflow-visible transition-transform select-none">
            <div className={cn("relative z-10 flex-1 flex flex-col justify-between overflow-visible bg-[#FAF6EE] dark:bg-[#151A22] border-y-2 border-[var(--border-paper)] dark:border-[#3A4556]", isArabic ? "border-e-2 border-s-0 shadow-[4px_0px_0px_var(--shadow-anchor)]" : "border-s-2 border-e-0 shadow-[-4px_0px_0px_var(--shadow-anchor)]", "paper-ruled")}>
              <div className="px-3.5 pt-3.5 pb-2.5 flex items-center justify-between border-b-2 border-dashed border-[var(--border-paper)]/15 dark:border-white/10 bg-[#EBE3D3]/60 dark:bg-white/5">
                <div className="flex items-center gap-1.5"><span className="text-sm">📖</span><span className="font-serif text-xs font-black tracking-tight text-[var(--ink-primary)]">{dict.sidebar.folioIndex}</span></div>
                <button onClick={() => setIsOpen(false)} className="p-1 rounded-md border border-[var(--border-paper)] dark:border-white/20 bg-white/60 dark:bg-white/10 hover:rotate-90 transition-transform cursor-pointer" aria-label="Close">
                  <X className="w-3.5 h-3.5 stroke-[2.5]" />
                </button>
              </div>

              <div className="flex-1 flex flex-col justify-center gap-2.5 sm:gap-3 py-3 overflow-visible ps-1 pe-0">
                {BOOKMARKS.map((item) => (
                  <MobileRibbonItem
                    key={item.key}
                    item={{ ...item, href: basePath === "/" ? `#${item.key}` : href(`/#${item.key}`) }}
                    title={(dict.nav.bookmarks[item.key] || { title: item.key }).title}
                    code={(dict.nav.bookmarks[item.key] || { code: "01" }).code}
                    isActive={activeSection === item.key}
                    isArabic={isArabic}
                    activeLabel={dict.sidebar.active}
                    onSelect={() => handleSelectSection(item.key)}
                  />
                ))}
              </div>

              <div className="p-2.5 bg-[#EBE3D3]/90 dark:bg-[#11161F] border-t-2 border-[var(--border-paper)]/20 dark:border-white/15 flex flex-col gap-2 shrink-0">
                <MobileScholarDocket onClose={() => setIsOpen(false)} />
                <div className="flex items-center justify-between gap-1.5 p-1 rounded-lg border-2 border-[var(--border-paper)] dark:border-[#3E4A5C] bg-[var(--surface-card)] dark:bg-[#18212D] shadow-[2px_2px_0px_var(--shadow-anchor)]">
                  <button onClick={() => { setIsOpen(false); setIsSearchOpen(true); }} className="flex-1 flex items-center justify-center gap-1.5 px-2 py-1 rounded-md border-2 border-[var(--border-paper)] dark:border-[#4B5565] bg-[var(--surface-subtle)] dark:bg-[#18212D] text-[var(--ink-primary)] dark:text-[#F3EFE6] shadow-[1.5px_1.5px_0px_var(--shadow-anchor)] hover:-translate-y-0.5 transition-all cursor-pointer">
                    <Search className="w-3.5 h-3.5 text-[var(--accent-terracotta)]" />
                    <span className="font-mono text-[10px] font-black uppercase">{dict.nav.searchButton}</span>
                  </button>
                  <ThemeToggle />
                  <LanguageToggle />
                </div>
                <p className="font-handwriting text-[11px] text-[var(--accent-terracotta)] font-bold flex items-center justify-center gap-1.5 leading-tight"><CornerPointer size="xs" /><span>{dict.sidebar.tip}</span></p>
              </div>
            </div>

            <div className={cn("relative z-20 w-10 sm:w-11 shrink-0 flex flex-col items-center justify-between py-5 px-1 bg-[#1E2734] text-[#FDF1CC] border-y-2 border-[var(--border-paper)] dark:border-[#3A4556]", isArabic ? "border-s-2 border-e-0 shadow-[-3px_0px_0px_var(--shadow-anchor)]" : "border-e-2 border-s-0 shadow-[3px_0px_0px_var(--shadow-anchor)]")}>
              <div className="flex flex-col items-center gap-1.5 opacity-90"><span className="text-xs">📜</span><span className="font-mono text-[8px] font-black uppercase tracking-wider text-amber-400">INDEX</span></div>
              <div className="h-16 w-0.5 border-s border-dashed border-amber-300/40 my-2" />
              <div className="font-serif text-[10px] font-black tracking-widest uppercase opacity-75 [writing-mode:vertical-rl] rotate-180">STUDYSYNC</div>
            </div>
          </div>
        </>
      )}

      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </aside>
  );
}
