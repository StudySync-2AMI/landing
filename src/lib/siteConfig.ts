export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://studysync.edu";
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:5173";

export const SUPPORTED_LANGS = ["ar", "en"] as const;
export type SiteLang = (typeof SUPPORTED_LANGS)[number];
export const DEFAULT_LANG: SiteLang = "ar";

export function isValidLang(lang: string): lang is SiteLang {
  return lang === "ar" || lang === "en";
}

export function localizedPath(lang: SiteLang, path: string): string {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `/${lang}${clean}`;
}

