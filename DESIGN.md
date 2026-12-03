# Design System — Architectural Blueprint Studio

## Visual World

**Architectural Blueprint Studio** combines the precision of technical drafting sheets (`Alabaster #F4F6FA` with subtle 48px orthographic grid lines) and committed **Deep Blueprint Navy (`#0F1E3D` / `#0A1120`)** architectural bands, paired with Cobalt Blueprint primary actions and Signal Amber / Blueprint Teal status accents.

## Color Tokens (`src/app/globals.css`)

| Token | Light Mode | Dark Mode | Role |
| :--- | :--- | :--- | :--- |
| `--bg-paper` | `#F4F6FA` | `#0A1120` | Primary drafting canvas |
| `--bg-surface` | `#FFFFFF` | `#101A2E` | Elevated panels & cards |
| `--bg-elevated` | `#E9EEF6` | `#16233D` | Subtle inset panels & active states |
| `--bg-blueprint` | `#0F1E3D` | `#060B15` | Committed full-bleed Navy showcase/canvas band |
| `--text-ink` | `#0D1526` | `#EEF2F9` | Primary typography |
| `--text-muted` | `#475569` | `#94A3B8` | Secondary metadata & descriptions |
| `--border-hairline` | `#D4DCE8` | `#233452` | Structural 1px borders & dividers |
| `--accent-primary` | `#1D4ED8` | `#4F86FF` | Cobalt primary actions & active topology |
| `--accent-signal` | `#B45309` | `#F59E0B` | PK badges, `NEW` callouts, warning alerts |
| `--accent-status` | `#0F766E` | `#2DD4BF` | Live status, verified outputs, FK/success |

## Typography (`src/app/layout.tsx`)

- **Display (`--font-display`):** `Schibsted Grotesk` — tight architectural headings (`tracking-[-0.03em]`), crisp hierarchy without cliché display serifs.
- **Body (`--font-sans`):** `Hanken Grotesk` — high-legibility humanist sans for long-form case studies and UI copy.
- **Monospace (`--font-mono`):** `Fira Code` — reserved strictly for timestamps (`tabular-nums`), SQL/Mermaid code, schema tags, route paths, and CLI commands.

## Layout & Component Conventions

- **No eyebrow pills above headings:** Headings lead directly; status/location metadata sits in structural header strips.
- **No nested cards or hard offset block shadows:** Surfaces rely on 1px hairline borders, gentle architectural elevation (`--shadow-editorial`), and clear contrast boundaries.
- **Browser Surfaces:** `::selection`, `caret-color`, `:focus-visible` (`2px solid var(--accent-primary)`), custom thin scrollbars, and `tabular-nums` are themed across the site.
- **Print Support:** `@media print` overrides dark mode to clean `#FFFFFF` paper with `#0D1526` ink for `/cv` and `/lab` Invoice/Receipt PDFs.
