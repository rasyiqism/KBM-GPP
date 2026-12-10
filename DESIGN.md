# KBM-GPP (Ganerate Poster Promosi) — Design Direction

## Identity & Character
- **Product**: KBM-GPP (Ganerate Poster Promosi), a fast utility for resellers and marketing teams to stamp names and WhatsApp numbers onto blank poster templates.
- **Tone**: Warm Editorial Print Studio — calm, practical, zero clutter.
- **Dials**: `ENERGY 2` / `RHYTHM 2` / `MOTION 1` (tactile, purposeful, no decorative bloat).

## Palette
- **Surfaces**: Layered warm neutrals (`stone-50` canvas, `white` panels, `stone-100` wells).
- **Primary Accent**: Red (`red-600` / `red-700`) for brand, primary creation and export actions.
- **Destructive**: Neutral outline (`stone-300` border, `stone-800` text) with a trash icon, so delete never competes with the red brand CTA. Inline form errors stay `red-700` text.
- **Contrast**: Minimum `stone-600` for secondary text and `stone-500` only on large/bold UI labels where contrast meets WCAG AA 4.5:1.

## Typography
- **UI**: `Plus Jakarta Sans` (`font-extrabold tracking-tight` for titles).
- **Numbers / Codes**: `font-mono` for phone numbers and pixel readouts.

## Layout & Responsiveness
- **Mobile (`< lg`)**: Full-edge (`w-full`, `rounded-none`, `border-x-0`) poster canvas + reseller list, with sidebars housed in native `<dialog>` drawers and a sticky bottom action bar.
- **Desktop (`lg:`)**: Docked Swiss-grid hairline workspace (`divide-x divide-stone-200`) with text controls (left), live poster canvas (center), and reseller list (right).
