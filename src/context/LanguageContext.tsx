"use client";

import React, { createContext, useContext, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { LocaleDict } from "@/lib/i18n";
import { SiteLang, localizedPath } from "@/lib/siteConfig";

export type Language = SiteLang;
export type Direction = "rtl" | "ltr";

interface LanguageContextType {
  language: Language;
  direction: Direction;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  href: (path: string) => string;
  t: (path: string, fallback?: string) => any;
  dict: LocaleDict;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({
  children,
  initialLang,
  initialDict,
}: {
  children: React.ReactNode;
  initialLang: Language;
  initialDict: LocaleDict;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const language = initialLang;
  const direction: Direction = language === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = direction;
    localStorage.setItem("studysync-lang", language);
  }, [language, direction]);

  const setLanguage = (nextLang: Language) => {
    if (nextLang === language) return;
    const stripped = pathname.replace(/^\/(ar|en)(?=\/|$)/, "") || "/";
    router.push(localizedPath(nextLang, stripped));
  };

  const toggleLanguage = () => {
    setLanguage(language === "ar" ? "en" : "ar");
  };

  const href = (path: string) => localizedPath(language, path);

  const t = (path: string, fallback: string = ""): any => {
    const keys = path.split(".");
    let current: any = initialDict;
    for (const key of keys) {
      if (current && typeof current === "object" && key in current) {
        current = current[key];
      } else {
        return fallback || path;
      }
    }
    return current;
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        direction,
        setLanguage,
        toggleLanguage,
        href,
        t,
        dict: initialDict,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
