# 01 — Architecture & `[lang]` Routing

## Directory Map

```text
landing/src/
├── app/
│   ├── layout.tsx              # Root HTML shell, Google Fonts, JSON-LD, base metadata
│   ├── page.tsx                # Redirects / -> /ar
│   ├── opengraph-image.tsx     # Generated 1200x630 OG image (next/og)
│   ├── robots.ts               # Dynamic/static robots.txt using SITE_URL
│   ├── sitemap.ts              # Static sitemap.xml with /ar + /en + hreflang
│   └── [lang]/
│       ├── layout.tsx          # generateStaticParams(['ar', 'en']), loads active dict, mounts Providers
│       ├── page.tsx            # Home (Server Component + HomeBelowFold dynamic split)
│       ├── academics/page.tsx
│       ├── attendance-safety/page.tsx
│       ├── ecosystem/page.tsx
│       ├── intelligence/page.tsx
│       ├── privacy/page.tsx
│       ├── signin/page.tsx
│       └── signup/page.tsx
├── components/
│   ├── layout/                 # Header, Footer, Providers, LanguageToggle, ThemeToggle, SearchModal
│   ├── sections/               # Route-grouped client section components
│   └── ui/                     # Paper, annotations, fasteners, headers (LocalizedPageHeader), navigation (LocalizedLink)
├── context/
│   ├── LanguageContext.tsx     # Receives initialLang + initialDict from [lang]/layout.tsx
│   └── AuthContext.tsx
├── lib/
│   ├── siteConfig.ts           # SITE_URL, APP_URL, SUPPORTED_LANGS, localizedPath()
│   ├── i18n.ts                 # getDictionary(lang), buildAlternates(lang, routePath)
│   └── utils.ts
└── locales/
    ├── ar.json
    └── en.json
```

## Server vs. Client Boundary

- `app/[lang]/**/page.tsx` and `app/[lang]/layout.tsx` are **Server Components**.
- Interactive sections (`components/sections/**`), navigation (`components/ui/navigation/**`), and `LocalizedPageHeader` are **Client Components** (`"use client"`).
- Below-the-fold sections on the home page are loaded through `HomeBelowFold.tsx` using `next/dynamic` so Hero + PitchNote render with minimal initial JS.

