# Design Brief

## Overview
Clean minimalist to-do list with teal accents and generous breathing room. Anti-clutter productivity tool focused on task clarity, not decoration.

## Tone & Differentiation
Brutalist restraint meets human warmth. No gratuitous gradients or shadows — clarity through strategic spacing, minimal borders, and purposeful color. Teal primary signals calm focus and completion readiness.

## Color Palette (OKLCH)

| Token | Light | Dark | Role |
|-------|-------|------|------|
| Primary | `0.65 0.15 190` | `0.70 0.18 190` | Actions, focus, completion |
| Success/Accent | `0.70 0.12 130` | `0.65 0.14 130` | Completed tasks |
| Destructive | `0.55 0.15 22` | `0.62 0.18 22` | Delete actions |
| Background | `0.98 0 0` | `0.12 0 0` | Page foundation |
| Card | `0.995 0 0` | `0.17 0 0` | Task container |
| Border | `0.92 0 0` | `0.25 0 0` | Zone dividers |
| Muted | `0.93 0 0` | `0.28 0 0` | Secondary text, disabled |

## Typography
- **Display**: Figtree (header, title) — geometric, modern, friendly
- **Body**: DM Sans (body text, form inputs) — clean, readable, minimal
- **Mono**: Geist Mono (technical elements) — crisp monospace

## Shape Language
Border radius: `6px` for inputs/buttons, `0px` for containers. 8px/16px/24px spacing grid.

## Structural Zones

| Zone | Treatment | Role |
|------|-----------|------|
| Header | Thin top bar, title + filter tabs, subtle `border-b` | Navigation & filtering |
| Main Content | Full-width task list with `gap-0` items, generous vertical padding | Task display |
| Task Item | Flat card with `border-b`, hover lifts with `bg-secondary` | Interactive task |
| Footer | Task count or empty state, centered, muted text | Status |

## Component Patterns
- **Checkbox**: Rounded square, teal ring on focus, checkmark on complete
- **Task text**: Strikethrough + muted color when completed
- **Filter tabs**: Active tab has `border-b-primary`, underline style
- **Delete button**: Text-only, destructive red, minimal hover state

## Motion
All transitions use `cubic-bezier(0.4, 0, 0.2, 1)` over 0.3s — checkbox toggle, filter tab switch, task fade on delete, hover state lifts.

## Constraints
- Max task list width: container center-aligned
- No shadows — only borders and background shifts
- Minimum 8px padding/gap everywhere
- All interactive elements have focus ring with `ring-offset-2`

## Signature Detail
Teal accent used sparingly — only for primary action (complete button), active filter, and focus states. This restraint makes the accent **pop** when it appears.
