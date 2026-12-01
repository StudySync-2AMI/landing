# SEO & Localization Guide — StudySync Landing

## Adding or Editing Copy

1. Edit **both** `src/locales/ar.json` and `src/locales/en.json`.
2. Access strings in client components via `useLanguage()`:
   ```tsx
   const { dict, t, href } = useLanguage();
   ```
3. Avoid hardcoding Arabic/English UI strings in `.tsx` files.

## Adding a New Route

1. Create `src/app/[lang]/<route>/page.tsx` as a **Server Component**.
2. Export `generateMetadata` using `getDictionary(lang)` and `buildAlternates(lang, "/<route>")` so `canonical` and `hreflang` (`ar`, `en`, `x-default`) are generated automatically.
3. Add the route to `PUBLIC_ROUTES` in `src/app/sitemap.ts` (keep `lastModified` static so `/sitemap.xml` stays statically prerendered).

## Built-in SEO Assets

- **OpenGraph Image**: `src/app/opengraph-image.tsx` (1200×630 PNG via `next/og`)
- **Robots**: `src/app/robots.ts`
- **Sitemap**: `src/app/sitemap.ts`
- **Structured Data**: `SoftwareApplication` JSON-LD in `src/app/layout.tsx`

