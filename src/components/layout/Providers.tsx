"use client";

import React from "react";
import { ThemeProvider } from "next-themes";
import { LanguageProvider } from "@/context/LanguageContext";
import { AuthProvider } from "@/context/AuthContext";
import type { LocaleDict } from "@/lib/i18n";
import type { SiteLang } from "@/lib/siteConfig";

export function Providers({
  children,
  initialLang,
  initialDict,
}: {
  children: React.ReactNode;
  initialLang: SiteLang;
  initialDict: LocaleDict;
}) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <LanguageProvider initialLang={initialLang} initialDict={initialDict}>
        <AuthProvider>{children}</AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
