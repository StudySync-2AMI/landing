# Getting Started — StudySync Landing

## Prerequisites

- **Node.js** 20+ and **npm**

## Installation & Local Development

```bash
cd landing
npm install
npm run dev
```

Open `http://localhost:3000` (automatically redirects `/` to `/ar`). Switch to `/en` via the header language toggle.

## Environment Variables

Create `landing/.env.local` when deploying to a custom domain:

```bash
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
NEXT_PUBLIC_APP_URL=https://app.yourdomain.com
```

When unset, `SITE_URL` defaults to `https://studysync.edu` via `src/lib/siteConfig.ts`.

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Next.js 16 dev server (Turbopack) |
| `npm run build` | Compile, type-check, and prerender all static `/ar` & `/en` routes |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

