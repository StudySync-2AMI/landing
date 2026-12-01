# 03 — SEO & Performance Rules

## Domain & Canonical Configuration

- All URLs derive from `SITE_URL` in [src/lib/siteConfig.ts](../../src/lib/siteConfig.ts):
  ```ts
  export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://studysync.edu";
  ```
- Root [src/app/layout.tsx](../../src/app/layout.tsx) sets `metadataBase: new URL(SITE_URL)`, `title.template: "%s | StudySync"`, `openGraph`, `twitter`, `robots`, and `SoftwareApplication` JSON-LD.

## Per-Route Metadata & `hreflang`

Every `src/app/[lang]/**/page.tsx` must export `generateMetadata`:

```ts
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLang(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: dict.pageHeaders.<key>.title,
    description: dict.pageHeaders.<key>.subtitle,
    alternates: buildAlternates(lang, "/<route>"),
  };
}
```

- Auth routes (`/signin`, `/signup`) must keep `robots: { index: false, follow: false }`.

## Sitemap, OG Image, & Fonts

- [src/app/sitemap.ts](../../src/app/sitemap.ts) uses a fixed `lastModified` date (`new Date("2026-12-01")`) so `/sitemap.xml` stays `○ (Static)` and emits both `/ar/*` and `/en/*` with `alternates.languages`.
- [src/app/opengraph-image.tsx](../../src/app/opengraph-image.tsx) generates a static 1200×630 PNG via `next/og`.
- Decorative/secondary fonts (`Amiri`, `Caveat`, `Aref_Ruqaa`) in `layout.tsx` have `preload: false` so primary UI fonts (`IBM_Plex_Sans_Arabic`, `Outfit`, `Playfair_Display`) load first.
- Heavy below-the-fold sections on `/` are split via `next/dynamic` in [HomeBelowFold.tsx](../../src/components/sections/home/HomeBelowFold.tsx).

