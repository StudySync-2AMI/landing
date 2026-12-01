# 05 — Reusable AI Prompts (`landing`)

Copy-paste these prompts when asking an AI agent to work on `landing/`.

---

## 1. Add a New Bilingual Page

```text
Add a new route `/<route>` to `landing/`:
1. Create `src/app/[lang]/<route>/page.tsx` as a Server Component (no `"use client"`).
2. Export `generateMetadata` using `getDictionary(lang)` and `buildAlternates(lang, "/<route>")`.
3. Add `pageHeaders.<key>` and section copy to both `src/locales/ar.json` and `src/locales/en.json`.
4. Render `<LocalizedPageHeader pageKey="<key>" />` and client section components under `src/components/sections/<route>/`.
5. Register the route in `PUBLIC_ROUTES` inside `src/app/sitemap.ts` (keep `lastModified` static).
6. Run `npm run build` and verify `/ar/<route>` and `/en/<route>` are `○ (Static)`.
```

## 2. Audit & Eliminate Hardcoded Strings

```text
Scan `landing/src` for any `.ts` or `.tsx` files containing Arabic characters (`[\u0600-\u06FF]`) or `language === "ar" ? "..." : "..."` string ternaries:
1. Move all text into `src/locales/en.json` and `src/locales/ar.json`.
2. Update components to read from `dict.*` or `t(...)` (and Server Components from `getDictionary(lang)`).
3. Re-scan `landing/src` to confirm 0 Arabic matches in `.ts`/`.tsx` files, then run `npm run build`.
```

## 3. Optimize Core Web Vitals & Bundle Size

```text
Audit `landing/src` for Core Web Vitals and JS bundle size:
1. Ensure all `page.tsx` files remain Server Components.
2. Lazy-load heavy below-the-fold client sections via `next/dynamic`.
3. Verify decorative Google Fonts in `src/app/layout.tsx` have `preload: false`.
4. Run `npm run build` and confirm all public routes remain `○ (Static)`.
```

## 4. Add Rich Structured Data (JSON-LD)

```text
Add `<SchemaType>` JSON-LD structured data to `landing/src/app/[lang]/<route>/page.tsx` (for example `FAQPage` on `/[lang]/page.tsx`):
1. Build the JSON-LD object from `getDictionary(lang)` on the server so Arabic pages emit Arabic schema and English pages emit English schema.
2. Render `<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />`.
3. Run `npm run build` to verify TypeScript and static prerendering pass.
```

## 5. Pre-Deploy SEO & Build Verification

```text
Run a full pre-deploy check on `landing/`:
1. Verify `NEXT_PUBLIC_SITE_URL` fallback in `src/lib/siteConfig.ts` and `robots.ts` / `sitemap.ts`.
2. Run `npm run lint` and `npm run build`.
3. Confirm all `/ar/*`, `/en/*`, `/opengraph-image`, `/robots.txt`, and `/sitemap.xml` routes are `○ (Static)`.
4. Scan `src/` for `[\u0600-\u06FF]` (must be 0 matches).
```

