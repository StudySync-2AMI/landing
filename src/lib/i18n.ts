import type { Metadata } from "next";
import type arLocale from "@/locales/ar.json";
import { SiteLang, localizedPath } from "./siteConfig";

export type LocaleDict = typeof arLocale;

export async function getDictionary(lang: SiteLang): Promise<LocaleDict> {
  if (lang === "en") {
    return (await import("@/locales/en.json")).default;
  }
  return (await import("@/locales/ar.json")).default;
}

export function buildAlternates(lang: SiteLang, routePath: string): Metadata["alternates"] {
  return {
    canonical: localizedPath(lang, routePath),
    languages: {
      ar: localizedPath("ar", routePath),
      en: localizedPath("en", routePath),
      "x-default": localizedPath("ar", routePath),
    },
  };
}

