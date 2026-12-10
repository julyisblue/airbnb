---
kind: component
component: Callout
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/LNrHXIqnBSTcSBrpPVFcMj/-asg2--Airbnb-web-ui?node-id=238-3071
facts_complete: true
open_questions: 0
---

# Callout Component Plan

## 1. Request and Applied Rules

- **Requested work:** New Callout component matching Figma node 238:3071 (361×165). White surface, rounded border, no shadow. Contains heading, thumbnail, status label, title, and reservation code.
- **Figma file/node/read time:** LNrHXIqnBSTcSBrpPVFcMj / 238:3071 / 2026-12-09 / cached
- **Target code/token baseline:** `src/tokens/tokens.css`

## 2. Component Role and AI Interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Figma: "Callouts" 361×165, "Cancelation" variant | Reservation info callout with status, thumbnail, and details | Confirmed |
| Border/shadow | Figma: border 1px #DDDDDD, no shadow | Thin border, no shadow | Confirmed |
| Interactive elements | None in Figma | Display-only | Confirmed |

## 3. Change Scope

- **New component:** `src/components/Callout/` (Callout.tsx, Callout.css, Callout.stories.tsx, Callout.figma.tsx, index.ts)
- **No existing files modified.**

## 4. Layout (from Figma 238:3071)

```
┌──────────────────────────────────┐ 361px wide, white bg, border #DDDDDD, rounded 12px, padding 24px
│                                  │
│ Your reservation                 │ Heading: 18px semibold, --color-text
│                                  │ ↑ 24px gap
│ ┌────────┐ CANCELED              │ Thumbnail: 108×72, bg #DDDDDD, rounded 12px
│ │  thumb  │ tiny house, tiny farm│ Status: 12px semibold, --color-danger
│ │  (gray) │                      │ Title: 16px semibold, --color-text
│ └────────┘ Reservation code: ... │ Code: 12px regular, --color-text
│           ↑ 16px gap             │
└──────────────────────────────────┘ 165px tall
```

**Spacing:**
- Root padding: 24px all sides
- Inner column gap: 24px (heading → content row)
- Content row gap: 16px (thumbnail → text stack)
- Text stack gap: 2px (status → info group)
- Info group gap: 8px (title → code)

## 5. Color / Token Mapping

| Element | Figma value | CSS token | Match |
|---|---|---|---|
| Card bg | #FFFFFF | var(--color-surface-raised) | ✓ |
| Card border | #DDDDDD | var(--color-border) | ✓ |
| Heading text | #222222 | var(--color-text) | ✓ |
| Thumbnail bg | #DDDDDD | var(--color-border) | ✓ |
| Status "CANCELED" | #C13515 | var(--color-danger) | ✓ |
| Title text | #222222 | var(--color-text) | ✓ |
| Code text | #222222 | var(--color-text) | ✓ |

## 6. Typography

| Element | Figma style | Token |
|---|---|---|
| Heading "Your reservation" | 18px semibold 590 | --font-type-body-copy-18pt-semibold |
| Status "CANCELED" | 12px semibold 590 | --font-type-body-copy-12pt-semibold |
| Title "tiny house, tiny farm" | 16px semibold 590 | --font-type-body-copy-16pt-semibold |
| Code "Reservation code: ..." | 12px regular 400 | --font-type-body-copy-12pt-regular |

## 7. Nested Parts

None. No icons or SVGs in this component.

## 8. Public API

| Prop | Type | Default | Behavior | Confirmed |
|---|---|---|---|---|
| `heading` | string | — | Header text. E.g. "Your reservation" | Confirmed |
| `image` | string | `""` | Thumbnail URL (gray placeholder if empty) | Confirmed |
| `status` | string | — | Status label. E.g. "CANCELED" | Confirmed |
| `title` | string | — | Title text. E.g. "tiny house, tiny farm" | Confirmed |
| `code` | string | — | Reservation code. E.g. "XMPQKAPZ6D" | Confirmed |

## 9. Q&A

No questions — all facts clear from Figma and user spec.

## 10. Verification Plan

| Check | Expected | Method |
|---|---|---|
| Card renders at 361×165 | White bg, border, rounded 12px | Storybook, computed style |
| Heading style | 18px semibold, --color-text | Computed style |
| Thumbnail | 108×72, bg --color-border, rounded 12px | Computed style |
| Status style | 12px semibold, --color-danger | Computed style |
| Title style | 16px semibold, --color-text | Computed style |
| Code style | 12px regular, --color-text | Computed style |
| Spacing | 24px padding, 24px/16px/2px/8px gaps | Computed style |
| Token compliance | No raw color literals | `pnpm ds:guard` |

**Required commands:** `pnpm ai:check Callout`, `pnpm ai:verify Callout`, `pnpm typecheck`, `pnpm ds:guard`
