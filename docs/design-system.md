# StudySync Design System — Academic Atelier

> This document describes the visual language, tokens, typography, textures, and tactile components observed in **StudySync Landing** (`src/app/globals.css`, `src/app/layout.tsx`, and `src/components/ui/`).

---

## 1. What the Design Is About

StudySync rejects sterile, generic SaaS glassmorphism in favor of an **Academic Atelier (Scholar's Desk & Notebook)** aesthetic:

- **Physical Paper & Ink**: Warm parchment surfaces (`#F4EFE6`, `#FAF6EE`), solid `2px` ink borders (`#3D352E`), and crisp hard offset shadows (`4px 4px 0px #3D352E`) instead of blurry drop shadows.
- **Editorial Cognitive Hierarchy**:
  - **Serif** (`Playfair Display` / `Amiri`) conveys authority for headlines, brand marks, and primary CTA labels.
  - **Sans** (`Outfit` / `IBM Plex Sans Arabic`) keeps body copy, forms, and navigation scannable.
  - **Handwriting** (`Caveat` / `Aref Ruqaa`) adds human margin notes, greetings, and micro-annotations.
  - **Monospace** (`ui-monospace`) powers archival stamps, course codes, and status badges.
- **Tactile Interaction**: Buttons and cards behave like physical index cards — lifting slightly on hover (`translate(-1px, -2px)`) and pressing down into the desk on click (`translate(2px, 2px)`).
- **Authentic Bilingual RTL/LTR**: Every typographic voice, margin line (`.paper-margin-en` / `.paper-margin-ar`), and directional icon adapts automatically between English (`dir="ltr"`) and Arabic (`dir="rtl"`).

---

## 2. Color Tokens (`src/app/globals.css`)

### Light Mode — Warm Parchment (`:root`)

| Token | Value | Role |
| :--- | :--- | :--- |
| `--bg-paper` | `#F4EFE6` | Page canvas (warm parchment) |
| `--surface-card` | `#FAF6EE` | Primary card / index card surface |
| `--surface-subtle` | `#EBE3D3` | Secondary / utility tray surface |
| `--surface-docket` | `#E2D8C3` | Recessed docket / footer surface |
| `--border-paper` | `#3D352E` | Primary `2px` ink border |
| `--border-stone-strong` | `#28231D` | Strong border / scrollbar thumb |
| `--border-subtle` | `rgba(61, 53, 46, 0.18)` | Soft divider |
| `--ink-primary` | `#28231D` | Headings & primary body |
| `--ink-secondary` | `#584F45` | Secondary copy |
| `--ink-muted` | `#7E7467` | Captions, metadata, hints |
| `--shadow-anchor` | `#3D352E` | Hard offset shadow color |
| `--accent-terracotta` | `#B84224` | Primary academic accent / margin ink |
| `--accent-oxford` | `#1E3A5F` | Secondary scholarly navy |
| `--accent-sage` | `#265935` | Success / verified |
| `--accent-amber` | `#A66A14` | Warning / stamp |
| `--accent-purple` | `#7E6B9B` | Official / AI accent |
| `--accent-mint` | `#CBE6CB` | Highlighter / sticky note mint |
| `--accent-yellow` | `#FAF0CB` | Highlighter / washi tape yellow |
| `--accent-peach` | `#F8D6C0` | Highlighter / sticky note peach |

### Dark Mode — Midnight Study Desk (`.dark`)

| Token | Value | Role |
| :--- | :--- | :--- |
| `--bg-paper` | `#11151C` | Deep slate-navy canvas |
| `--surface-card` | `#181E27` | Card surface |
| `--surface-subtle` | `#1F2733` | Utility / inset surface |
| `--surface-docket` | `#151B24` | Docket surface |
| `--border-paper` | `#3A4556` | Crisp `2px` slate border |
| `--border-stone-strong` | `#526078` | Strong border |
| `--ink-primary` | `#F9F7F1` | Warm ivory ink |
| `--ink-secondary` | `#C2C9D6` | Secondary copy |
| `--ink-muted` | `#8E99AA` | Muted text |
| `--shadow-anchor` | `#090B0F` | Deep shadow anchor |
| `--accent-terracotta` | `#E76F51` | Luminous terracotta |
| `--accent-oxford` | `#7AA2C7` | Luminous oxford blue |
| `--accent-sage` | `#7BB882` | Luminous sage |
| `--accent-amber` | `#E2A03F` | Luminous amber |

---

## 3. Typography System (`src/app/layout.tsx` & `globals.css`)

| Voice | LTR (`dir="ltr"`) | RTL (`dir="rtl"`) | Typical Usage |
| :--- | :--- | :--- | :--- |
| `font-serif` | `Playfair Display` (`--font-playfair`) | `Amiri` (`--font-amiri`) | Hero titles, section headings, CTA labels |
| `font-sans` | `Outfit` (`--font-outfit`) | `IBM Plex Sans Arabic` (`--font-ibm-plex-arabic`) | Body text, controls, navigation |
| `font-handwriting` | `Caveat` (`--font-caveat`) | `Aref Ruqaa` (`--font-aref-ruqaa`) | Margin notes, greetings, pointers |
| `font-mono` | `ui-monospace` | `ui-monospace` | Stamps, course codes, badges |

---

## 4. Paper Textures, Shadows & Tactile Classes

- **`.scrapbook-card`**: `background: var(--surface-card)`, `border: 2px solid var(--border-paper)`, `box-shadow: var(--shadow-offset)` (`4px 4px 0px`). Dark mode uses `#3A4556` border and `3px 3px 0px #080A0E, 0 0 0 1px rgba(255,255,255,0.1)`.
- **`.scrapbook-btn`**: `border: 2px solid var(--border-paper)`, `box-shadow: var(--shadow-offset)`. Lifts `(-1px, -2px)` on `:hover` and presses `(2px, 2px)` on `:active`.
- **`.paper-grain-overlay`**: Subtle dot-grid paper grain (`24px x 24px` radial dots).
- **`.paper-ruled`**: `30px` repeating horizontal notebook rules (`--ruled-line`).
- **`.paper-grid`**: `20px x 20px` archival graph grid.
- **`.archival-stamp`**: `2px dashed currentColor`, uppercase monospace, `0.08em` tracking.
- **`.book-page-strata` & `.book-headband`**: Book fore-edge leaf stripes and woven spine binding patterns.

---

## 5. UI Component Primitives (`src/components/ui/`)

Import shared primitives from `@/ui` (`src/components/ui/index.ts`):

- **Paper Surfaces (`ui/paper/`)**:
  - `PaperCard` — `variant: "plain" | "ruled" | "grid"`, `tilt: "none" | "slight-left" | "slight-right" | "left" | "right"`, `shadow: "none" | "scrapbook" | "scrapbook-lg" | "soft"`.
  - `NotebookCard` — Ruled/grid card with optional top `holePunches` and corner `badge`.
  - `StickyNote` — Colored note (`yellow`, `mint`, `peach`, `lavender`, `cyan`) with optional `tape` or `pin`.
  - `SpiralSpine` — Decorative notebook spiral binding.
- **Fasteners (`ui/fasteners/`)**: `WashiTape` / `Tape` (clipped angled tape strips), `PaperClip`, `PushPin`.
- **Annotations (`ui/annotations/`)**: `Highlight`, `SketchUnderline`, `HandwrittenNote`, `StampBadge`, `ArchivalStamp`, `AnnotationPointer` (`BracketPointer`, `CornerPointer`, `CurvePointer`, `HandPointer`, `LoopPointer`, `SketchPointer`).
- **Navigation & Headers (`ui/navigation/`, `ui/headers/`)**: `BookmarkRibbonNav`, `MobileBookmarkSidebar`, `ScholarDeskTickets`, `LocalizedPageHeader`, `SectionHeader`.

