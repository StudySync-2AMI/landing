# 02 — i18n & Localized Navigation

## How Locale Loading Works

1. `[lang]/layout.tsx` calls `getDictionary(lang)` (`src/lib/i18n.ts`), which dynamically imports only `@/locales/ar.json` or `@/locales/en.json` on the server.
2. It passes `initialLang` and `initialDict` into `<Providers>` → `<LanguageProvider>`.
3. The client only receives the active language's dictionary (no dual-bundle JSON bloat).

## Using Translations in Components

```tsx
"use client";
import { useLanguage } from "@/context/LanguageContext";

const { dict, t, language, direction, toggleLanguage, href } = useLanguage();
```

- Prefer `dict.<section>.<key>` for typed access, or `t("section.key")` for dot-path lookup.
- Never embed Arabic strings or `language === "ar" ? "..." : "..."` text ternaries in `.tsx` files.
- **Zero Untranslated `t()` Placeholders**: NEVER add a `t("...")` key in a `.tsx`/`.ts` file without immediately adding its real English and Arabic translations in **both** `src/locales/en.json` and `src/locales/ar.json` in the same task. Every `t(...)` or `dict.*` key must resolve to a real string, never a raw key path.

## Internal Links & Active Route Checks

- **Links**: Use `LocalizedLink` (`@/components/ui/navigation/LocalizedLink`) instead of `next/link`:
  ```tsx
  import { LocalizedLink as Link } from "@/components/ui/navigation/LocalizedLink";
  <Link href="/academics">...</Link> // Automatically resolves to /ar/academics or /en/academics
  ```
- **Programmatic navigation**: Use `router.push(href("/"))` from `useLanguage()`.
- **Active path matching**: Always strip the language prefix before comparing `pathname`:
  ```ts
  const basePath = pathname.replace(/^\/(ar|en)(?=\/|$)/, "") || "/";
  const isActive = basePath === "/academics";
  ```

