# StudySync Landing — AI Agent Instructions

You are working inside **StudySync Landing** (Next.js 16 App Router + Turbopack + React 19 + TypeScript + Tailwind CSS v4).
Read these rules before editing any file. Follow the task-specific playbooks in [`docs/agents/`](./docs/agents/).

---

## Zero-Violation Gate (Hard Stop)

- You MUST NEVER violate any rule in this file or `docs/agents/` silently.
- If a user request or edge case appears to require breaking or bending **any** rule below, **STOP before editing** and ask the user in an **in-session MCQ popup** (`ask_question`) with these options:
  1. **Keep the strict rule and use a compliant alternative** *(Recommended)*
  2. **Allow a one-time exception for this task only**
  3. **Update `AGENTS.md` / `docs/agents/` permanently to change the rule**
- dont use local language conditioning for ui strings, instead use t() function to get the localized string and then use it in the component.
- NEVER add a `t(...)` placeholder tag/key in any component without immediately adding its real English and Arabic translations to **both** `src/locales/en.json` and `src/locales/ar.json` in the same task. Every `t(...)` or `dict.*` key MUST resolve to a real translated string, never a raw key path.
- If the user asks to do something, always use ask_question to ask the user what to do, don't just do it for them.
- always make sure there are no dead ends for users in the website, they should be able to go back or forward to other pages from any page.
- the mobile view should be responsive and should work on all screen sizes.   
- make sure there are no security issues or vulnerabilities.
- make sure all the pages are seo friendly and have proper metadata and always pass the performance tests and best prcatices

## Pattern-Drift & Rule-Update Protocol (Mandatory)

Whenever the user states a preference, convention, or correction that is **not yet documented** in `AGENTS.md` or `docs/agents/` (or overrides an existing rule):

1. Detect the off-pattern or undocumented instruction immediately.
2. **In the same session**, present a multiple-choice popup (using `ask_question` when available, or a concise numbered MCQ otherwise) asking the user:
   - **Add this rule permanently to `AGENTS.md` / `docs/agents/`** *(Recommended)*
   - **Apply for this session only (do not update docs)**
   - **Replace the existing conflicting rule in `AGENTS.md` / `docs/agents/`**
3. If approved, update the relevant doc and re-verify links.

---

## Non-Negotiable Rules

1. **Keep Every `page.tsx` as a Server Component**
   - `NEVER` add `"use client"` to any `src/app/**/page.tsx`.
   - Every route under `src/app/[lang]/` MUST export `generateMetadata` using `getDictionary(lang)` and `buildAlternates(lang, routePath)`.
   - Use `<LocalizedPageHeader pageKey="..." />` for reactive headers, and keep interactive UI inside `components/sections/**`.

2. **All User-Facing Text Must Live in `src/locales/{en,ar}.json`**
   - `NEVER` hardcode Arabic characters (`[\u0600-\u06FF]`) or `language === "ar" ? "..." : "..."` string ternaries in `.ts` or `.tsx` files.
   - `ALWAYS` read copy from `dict.<section>.<key>` or `t("...")` via `useLanguage()`.
   - `NEVER` add a `t(...)` placeholder key in `.tsx`/`.ts` without adding its actual English and Arabic values to **both** `src/locales/en.json` and `src/locales/ar.json` in the same change.
   - `ONLY` use `isArabic` / `language === "ar"` for RTL/LTR styling (`clipPath`, `rotate`, chevron direction).
   - Always update **both** `src/locales/en.json` and `src/locales/ar.json`.

3. **Always Use Localized Navigation**
   - `NEVER` use raw `next/link` with unprefixed `href="/academics"`.
   - `ALWAYS` use `LocalizedLink` (`@/components/ui/navigation/LocalizedLink`) or `useLanguage().href(path)`.
   - When matching `usePathname()`, strip the `/ar` or `/en` prefix first:
     ```ts
     const basePath = pathname.replace(/^\/(ar|en)(?=\/|$)/, "") || "/";
     ```

4. **Preserve Static Generation & SEO**
   - `NEVER` use `new Date()` in `src/app/sitemap.ts` (keeps `/sitemap.xml` `○ (Static)`).
   - Read the site domain from `SITE_URL` and app link from `APP_URL` in `src/lib/siteConfig.ts`; never hardcode domains in individual routes.
   - Authentication (Sign In / Sign Up) lives in `StudySyncApp` (linked via `APP_URL`), not in `landing/`.

---

## Task → Playbook Routing

| Task Type | Read First |
| :--- | :--- |
| Adding `[lang]` routes or Server/Client components | [01-architecture-and-routing.md](./docs/agents/01-architecture-and-routing.md) |
| Adding copy, links, or active-route checks | [02-i18n-and-navigation.md](./docs/agents/02-i18n-and-navigation.md) |
| Editing metadata, `hreflang`, sitemap, OG image, or fonts | [03-seo-and-performance.md](./docs/agents/03-seo-and-performance.md) |
| Finishing any task (required checks) | [04-checklist-and-commands.md](./docs/agents/04-checklist-and-commands.md) |
| Reusable high-signal prompts for this app | [05-prompts.md](./docs/agents/05-prompts.md) |
| Designing UI, styling, colors, fonts, or stationery components | [06-design-system.md](./docs/agents/06-design-system.md) |

---

## Required Verification After Every Change

```bash
cd landing
npm run build
```

Verify all `/ar/*`, `/en/*`, `/opengraph-image`, `/robots.txt`, and `/sitemap.xml` routes appear as `○ (Static)`.
