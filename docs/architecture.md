# Architecture Overview — StudySync Landing

The landing site is a **Next.js 16 App Router** application using Turbopack, `cacheComponents`, and `partialPrefetching`.

## Key Design Decisions

1. **Bilingual `[lang]` Route Tree (`src/app/[lang]/`)**
   - Every page is statically prerendered for both `ar` and `en` via `generateStaticParams`.
   - `src/app/page.tsx` redirects `/` → `/ar`.
   - `src/app/[lang]/layout.tsx` loads only the active language's dictionary (`ar.json` or `en.json`) on the server and passes it to `Providers`.

2. **Server-First Pages + Client Islands**
   - All `page.tsx` files are **Server Components** that export `generateMetadata`.
   - Interactive UI (`components/sections/**`, `LocalizedPageHeader`, navigation) lives in `"use client"` components.
   - Below-the-fold sections on the home page are code-split via `next/dynamic` inside `HomeBelowFold.tsx`.

3. **Localized Navigation**
   - `LocalizedLink` (`src/components/ui/navigation/LocalizedLink.tsx`) automatically prefixes internal paths with `/ar` or `/en`.

