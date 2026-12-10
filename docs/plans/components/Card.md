---
kind: component
component: Card
revision: 7
status: approved
source_kind: figma
source_url: https://www.figma.com/design/LNrHXIqnBSTcSBrpPVFcMj/-asg2--Airbnb-web-ui?node-id=238-2379
facts_complete: true
open_questions: 0
---

# Card — Sleep Variant Plan

> Adds `variant="sleep"` to the existing Card component. Default, discount, and reservation variants are unchanged.

## 1. Request and Applied Rules

- **Requested work:** Add a Sleep Card variant (319×268) to the existing Card component. Simple layout: image + title + bed info. No border, no shadow, no heart, no badges.
- **Figma file/node/read time:** LNrHXIqnBSTcSBrpPVFcMj / 238:2379 / 2026-12-09 / cached
- **Target code/token baseline:** `src/tokens/tokens.css`, existing Card component

## 2. Component Role and AI Interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Figma: Sleep Card 319×268. Room/sleep info card | Simple room card with image and text | Confirmed |
| Border/shadow | None in Figma | No border, no shadow | Confirmed |
| Heart/badges/dots | Not rendered in sleep variant conditional | Not shown | Confirmed |
| Interactive elements | None in Figma | Display-only | Confirmed |

## 3. Change Scope

- **Files to change:**
  - `src/components/Card/Card.tsx` — add `variant="sleep"` branch
  - `src/components/Card/Card.css` — add sleep variant styles
  - `src/components/Card/Card.stories.tsx` — add Sleep story
  - `src/components/Card/Card.figma.tsx` — add sleep to variant enum
  - `src/components/Card/index.ts` — update `CardVariant` type
- **No new props needed.** Reuses existing `image`, `title`, `bedInfo`.

## 4. Layout (from Figma 238:2379)

```
┌───────────────────────────────┐ 319px wide, no border/shadow
│                               │
│      Image (gray placeholder) │ 319×212, rounded 12px
│                               │
├───────────────────────────────┤
│ Bedroom 2                     │ Title: 16px semibold (weight 510→590), #222222
│ 2 single beds                 │ Bed info: 14px regular, #5E5E5E
└───────────────────────────────┘ 268px tall
```

**Spacing:**
- Image: 319×212, rounded 12px, at top
- Gap image→title: 16px (228 - 212)
- Gap title→bed info: 7px (251 - 228 - 16)

## 5. Color / Token Mapping

| Element | Figma value | CSS token | Match |
|---|---|---|---|
| Image bg | #B0B0B0 | var(--color-border-strong) | ✓ |
| Title text | #222222 | var(--color-text) | ✓ |
| Bed info text | #5E5E5E | var(--color-neutral-08) | ✓ (same as other variants) |

## 6. Typography

| Element | Figma style | Token |
|---|---|---|
| Title "Bedroom 2" | 16px Medium (510) | --font-type-body-copy-16pt-semibold (closest, weight 590) |
| Bed info "2 single beds" | 14px Regular (400) | --font-type-body-copy-14pt-regular |

## 7. Nested Parts

None. No icons rendered in sleep variant.

## 8. Q&A

No questions — all facts are clear from Figma and user spec.

## 9. Verification Plan

| Check | Expected | Method |
|---|---|---|
| Card renders at 319×268 | Image 319×212, text below | Storybook, computed style |
| Title style | 16px semibold, --color-text | Computed style |
| Bed info style | 14px regular, --color-neutral-08 | Computed style |
| No border/shadow/heart/badges | None rendered | DOM inspection |
| Token compliance | No raw color literals | `pnpm ds:guard` |

**Required commands:** `pnpm ai:check Card`, `pnpm ai:verify Card`, `pnpm typecheck`, `pnpm ds:guard`
