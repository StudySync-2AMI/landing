# StudySync Landing

Bilingual (`ar` / `en`) marketing and documentation site for StudySync built with **Next.js 16 (App Router, Turbopack)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

## Key Features

- **Static Bilingual Routes (`/ar/*` & `/en/*`)**: Every public route is prerendered at build time via `generateStaticParams` with localized `metadata`, `canonical`, and `hreflang` alternates.
- **SEO-Ready**: Dynamic `opengraph-image.tsx`, static `sitemap.xml`, `robots.txt`, and `SoftwareApplication` JSON-LD schema.
- **Performance-First**: Server Component `page.tsx` files, per-locale dictionary loading on the server, `next/dynamic` for below-the-fold home sections, and `preload: false` on decorative Google Fonts.

## Environment Variables

Optional (falls back to `https://studysync.edu` when unset):

```bash
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
NEXT_PUBLIC_APP_URL=https://app.yourdomain.com
```

## Scripts

Run from `landing/`:

```bash
npm run dev    # Start Next.js dev server
npm run build  # Production build + TypeScript check + static prerender
npm run start  # Start production server
npm run lint   # Run ESLint
```

## Documentation

- **Human Docs**: [`docs/`](./docs/README.md) ([Getting Started](./docs/getting-started.md), [Architecture](./docs/architecture.md), [SEO & Localization](./docs/seo-and-i18n.md))
- **AI Agents**: Start with [AGENTS.md](./AGENTS.md), then follow the AI-only playbooks in [`docs/agents/`](./docs/agents/):
  - [01-architecture-and-routing.md](./docs/agents/01-architecture-and-routing.md) — `[lang]` App Router layout, Server vs Client boundaries
  - [02-i18n-and-navigation.md](./docs/agents/02-i18n-and-navigation.md) — `locales/{en,ar}.json`, `LanguageContext`, `LocalizedLink`
  - [03-seo-and-performance.md](./docs/agents/03-seo-and-performance.md) — `SITE_URL`, `generateMetadata`, `hreflang`, `sitemap.ts`, fonts, `next/dynamic`
  - [04-checklist-and-commands.md](./docs/agents/04-checklist-and-commands.md) — Verification checklist before finishing any task
  - [05-prompts.md](./docs/agents/05-prompts.md) — Reusable AI prompt templates
