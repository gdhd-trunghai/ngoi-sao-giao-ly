---
description: Non-color design tokens defined in `apps/web/app/app.css` and their naming scheme
read_when: Writing or reviewing CSS that needs a spacing, size, width, border, radius, or shadow value
---

# Design tokens

Non-color tokens live in `:root` of `apps/web/app/app.css`.
Use them instead of literal values. Color tokens and visual rules are in [DESIGN.md](../../DESIGN.md).

## Naming

| Prefix | Use |
| --- | --- |
| `--space-*` | Padding, margin, and gap, from `4xs` (0.125rem) to `section` |
| `--size-*` | Font sizes only |
| `--width-*` | Layout widths: `narrow`, `wide`, `content`, `card`, `dialog`, `popover` |
| `--box-*` | Fixed element heights and square sizes: icon, control, header, badge, switch, podium |
| `--border-*` | Border and outline widths: `thin` 1px, `medium` 2px, `thick` 3px |
| `--radius-*` | Corner radius, including `pill` |
| `--shadow-*` | Paper shadows: `paper` and `paper-lg` |
| `--rule-line-*` | Spacing of the ruled-line background |

## Exceptions

- Media queries keep literal breakpoints because CSS variables are not valid there: 48rem for tablet and 80rem for desktop.
- Podium heights on large screens use `clamp()` with `dvh` values.
- The visually hidden 1px size stays literal.
