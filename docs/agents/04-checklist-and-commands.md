# 04 — Agent Checklist & Verification Commands

Run these checks before reporting any task complete in `landing/`:

## 1. Production Build & Static Prerender Check

```bash
cd landing
npm run build
```

Verify:
- `Compiled successfully`
- `Finished TypeScript` with 0 errors
- All `/ar/*`, `/en/*`, `/opengraph-image`, `/robots.txt`, and `/sitemap.xml` routes are marked `○ (Static)`

## 2. Lint Check

```bash
cd landing
npm run lint
```

## 3. Arabic Text Audit (PowerShell)

Ensure zero Arabic characters exist outside `src/locales/ar.json`:

```powershell
Get-ChildItem -Path landing\src -Recurse -Include *.ts,*.tsx |
  Select-String -Pattern "[\u0600-\u06FF]" |
  Group-Object Path |
  Select-Object Count, Name
```

Expected output: empty (0 matches).

