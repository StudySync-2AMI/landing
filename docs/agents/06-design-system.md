# 06 — Design System & Tactile Stationery Rules

Follow these rules whenever designing, modifying, or adding UI in **StudySync Landing**. Read [`../design-system.md`](../design-system.md) for the full human reference.

---

## 1. Visual Identity ("Academic Atelier")

- **Core aesthetic**: Tactile stationery & scholar's notebook — warm parchment (`#F4EFE6`), index cards (`#FAF6EE`), solid `2px` ink borders (`#3D352E`), and hard offset shadows (`4px 4px 0px`).
- **NEVER** use generic SaaS glassmorphism (`backdrop-blur-xl` cards with soft blurry `shadow-2xl`), neon gradients, or cold pure-white `#FFFFFF` backgrounds on main surfaces.
- **ALWAYS** use CSS custom properties (`var(--bg-paper)`, `var(--surface-card)`, `var(--surface-subtle)`, `var(--border-paper)`, `var(--ink-primary)`, `var(--ink-secondary)`, `var(--ink-muted)`, `var(--shadow-anchor)`) so Light and Dark modes stay synchronized.

---

## 2. Typography Rules

- **Headings & Brand**: Use `font-serif` (`Playfair Display` in LTR, `Amiri` in RTL).
- **Body & UI Controls**: Use `font-sans` (`Outfit` in LTR, `IBM Plex Sans Arabic` in RTL).
- **Margin Notes & Callouts**: Use `font-handwriting` (`Caveat` in LTR, `Aref Ruqaa` in RTL) sparingly for micro-annotations, greetings, and pointer labels.
- **Stamps, Codes, Badges**: Use `font-mono` (`archival-stamp` or `StampBadge`).
- **NEVER** hardcode a single font family class that breaks Arabic (`dir="rtl"`). The `[dir="rtl"]` / `[dir="ltr"]` rules in `src/app/globals.css` handle font switching automatically.

---

## 3. Reuse `@/ui` Primitives First

Before building a new card, badge, or decorative element, check `src/components/ui/index.ts` (`@/ui`):

- **Cards**: `PaperCard` (`variant="plain" | "ruled" | "grid"`, `tilt`, `shadow="scrapbook"`) or `NotebookCard`.
- **Callouts**: `StickyNote` (`color="yellow" | "mint" | "peach" | "lavender" | "cyan"`, `tape`, `pin`).
- **Buttons**: Apply `.scrapbook-btn` with `border-2 border-[var(--border-paper)]` and `shadow-[4px_4px_0px_var(--shadow-anchor)]`.
- **Inline Emphasis**: `Highlight` (`yellow`, `mint`, `peach`) and `SketchUnderline` (`terracotta`, `oxford`, etc.).
- **Stamps & Fasteners**: `ArchivalStamp`, `StampBadge`, `WashiTape` / `Tape`, `PaperClip`, `PushPin`, `CornerPointer`, `AnnotationPointer`.

---

## 4. Dark Mode & Contrast Rules

- Dark mode uses `.dark` (`#11151C` paper, `#181E27` card, `#3A4556` `2px` border, `#F9F7F1` primary ink, `#090B0F` shadow anchor).
- Every custom background color on a card, badge, or button **MUST** define an explicit `dark:` counterpart with high contrast (`>= 4.5:1` for text).
- Keep `2px` borders solid in dark mode (`dark:border-[#3A4556]` or `var(--border-paper)`).

---

## 5. Motion, Rotation & RTL Discipline

- Tilts (`-rotate-1`, `rotate-1`, `-rotate-[0.5deg]`) belong on decorative cards/notes and should settle to `hover:rotate-0`. Never tilt dense forms or tables.
- Always use logical CSS properties (`start` / `end`, `ps-*` / `pe-*`, `ms-*` / `me-*`) and `rtl:rotate-180` on directional arrows.
- Keep `animate-orbit-float*` subtle (`4px` vertical float) and `pointer-events-none` on decorative tape/paperclips/grain overlays.

