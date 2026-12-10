---
kind: component
component: Navigation
revision: 3
status: approved
source_kind: figma
source_url: https://www.figma.com/design/LNrHXIqnBSTcSBrpPVFcMj/-asg2--Airbnb-web-ui?node-id=239-2833
facts_complete: true
open_questions: 0
---

# Navigation — Expanded Stays Variant Plan

> Adds `variant="expanded-stays"` to the existing Navigation component.

## 1. Request and Applied Rules

- **Requested work:** Add Expanded Stays Navigation variant (743×63) — wider search bar with labeled fields.
- **Figma file/node/read time:** LNrHXIqnBSTcSBrpPVFcMj / 239:2833 / 2026-12-09 / cached

## 2. Layout (from Figma 239:2833)

```
┌─────────────────────────────────────────────────────────────────┐
│ Where            │ Check-in     │ Check-out    │ Who            │ 🔍 │
│ Search destinations│ Add dates  │ Add dates    │ Add guests     │    │
└─────────────────────────────────────────────────────────────────┘
743×63, pill shape, white bg, border #D3D3D3, gap 1px, padding 6px
```

- 4 labeled fields separated by vertical lines (#D3D3D3)
- Each field: label (12px semibold #222) + sublabel (14px regular #717171)
- "Where" (209px) → sep → "Check-in" (129px) → sep → "Check-out" (129px) → sep → "Who" (209px)
- Search button: 48×48 pink circle with white magnifying glass

## 3. Token Mapping

- Border #D3D3D3 → var(--color-neutral-04) (AI proposal)
- Border #EBEBEB → var(--color-neutral-02)
- Label text #222222 → var(--color-text)
- Sublabel text #717171 → var(--color-text-secondary)
- Search icon pink #FF385C → var(--color-primary)

## 4. Change Scope

- `Navigation.tsx` — add `variant="expanded-stays"` branch
- `Navigation.css` — add expanded-stays variant styles
- `Navigation.stories.tsx` — add ExpandedStays story

## 5. Verification

**Required commands:** `pnpm ai:check Navigation`, `pnpm ai:verify Navigation`, `pnpm typecheck`
