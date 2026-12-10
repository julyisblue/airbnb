---
kind: component
component: DiscountCard
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/LNrHXIqnBSTcSBrpPVFcMj/-asg2--Airbnb-web-ui?node-id=238-2461
facts_complete: true
open_questions: 0
---

# DiscountCard Component Implementation Plan

> AI separates confirmed facts, interpretations, and questions. No implementation files are modified before user approval.

## 1. Request and Applied Rules

- **Requested work:** Create a brand-new DiscountCard component matching the Figma Discount Card design (node 238:2461, 324×429). Separate from existing Card. No border, no shadow.
- **Read common rules:** `docs/ai-component-workflow.md` v1.0
- **Figma file/node/read time:** LNrHXIqnBSTcSBrpPVFcMj / 238:2461 / 2026-12-09 / cached (pre-read by hook)
- **Target code/token baseline:** `src/tokens/tokens.css`
- **Note:** Do NOT touch existing Card component files.

## 2. Component Role and AI Interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Figma: Discount Card 324×429. A discounted stay listing with original price, discounted price, total price, Superhost badge | Discount stay listing card | Confirmed |
| Clickable area | Figma: no link/button overlay on card surface | Card is display-only; heart button is the only interactive element | Confirmed |
| Heart icon | Figma: 24×24 outline heart at top-right (left:284px, top:16px). Same SVG as Card. Not in my-assets. | Inline SVG from Figma. Toggle via `isFavorited` + `onFavoriteClick` | Confirmed (Q-01) |
| Carousel dots | Figma: 5 dots at image bottom (left:138px, top:294px) | Purely visual; no interaction | Confirmed |
| Superhost badge | Figma: white pill at top-left of image (left:16px, top:16px), text "Superhost", bg white, rounded 4px, padding 8px h / 4px v | Always shown (it's part of the discount card design) | Confirmed |
| Border/shadow | User: "no outer border or drop shadow" | Card has NO border and NO box-shadow | Confirmed |

## 3. Existing Component and Change Scope

- **New component:** `src/components/DiscountCard/DiscountCard.tsx` (and `.css`, `.stories.tsx`, `.figma.tsx`, `index.ts`)
- **No existing component modified.** The existing Card component is not touched.
- **Files to create:**
  - `src/components/DiscountCard/DiscountCard.tsx`
  - `src/components/DiscountCard/DiscountCard.css`
  - `src/components/DiscountCard/DiscountCard.stories.tsx`
  - `src/components/DiscountCard/DiscountCard.figma.tsx`
  - `src/components/DiscountCard/index.ts`
- **Impact:** None — new component, no consumers yet.

## 4. Nested Parts

No Figma component instances inside node 238:2461. All visual elements are inline vector layers.

- Heart icon: `none — drawn inside this part from the Figma SVG`
- Star icon: `none — drawn inside this part from the Figma SVG`
- Carousel dots: `none — drawn inside this part from the Figma SVG`
- Superhost badge: `none — built with CSS (white bg, rounded 4px, text)`
- Strikethrough line: `none — CSS text-decoration: line-through` (Figma uses an SVG line, CSS is equivalent)
- Middle dot separator: `none — text character "·"` (Figma uses a 2×2 SVG circle, visually equivalent)

## 5. Figma States and Sizes

| Figma node / combination | Read basis | State | Applied area | Icons | Code API/CSS | Confirmed |
|---|---|---|---|---|---|---|
| 238:2461 / Discount Card / 324×429 | Hook pre-read | Default (only) | Entire component | imgHeart, imgLine16, imgEllipse16, imgStar1, imgGroup1 | `ds-discount-card`, 324×429 | Confirmed |

- **Focus ring:** Heart button gets `:focus-visible` outline (2px `--color-primary`). Card root is not interactive.
- **States not in Figma:** Favorited heart (filled) — added per pattern from Card component.

## 6. Color / Alpha / Token Mapping

| Element | Figma value / variable | CSS token | Value | Match |
|---|---|---|---|---|
| Image placeholder bg | #B0B0B0 / Neutral 06 | var(--color-border-strong) | #B0B0B0 | ✓ |
| Superhost badge bg | #FFFFFF / Shade 01 | var(--color-shade-01) | #FFFFFF | ✓ |
| Title text | #222222 / Shade 02 | var(--color-text) | #222222 | ✓ |
| Discounted price amount | #222222 / Shade 02 | var(--color-text) | #222222 | ✓ |
| "night" text | #222222 / Shade 02 | var(--color-text) | #222222 | ✓ |
| Rating number + reviews | #222222 / Shade 02 | var(--color-text) | #222222 | ✓ |
| Star icon fill | #222222 / Shade 02 | var(--color-text) | #222222 | ✓ |
| Original price (strikethrough) | #5E5E5E / Neutral 08 | var(--color-neutral-08) | #5E5E5E | ✓ (AI proposal) |
| Subtitle text | #5E5E5E / Neutral 08 | var(--color-neutral-08) | #5E5E5E | ✓ (AI proposal) |
| Bed info text | #5E5E5E / Neutral 08 | var(--color-neutral-08) | #5E5E5E | ✓ (AI proposal) |
| Dates text | #5E5E5E / Neutral 08 | var(--color-neutral-08) | #5E5E5E | ✓ (AI proposal) |
| Total price text | #5E5E5E / Neutral 08 | var(--color-neutral-08) | #5E5E5E | ✓ (AI proposal) |
| Heart fill (unfavorited) | #222222 @ 30% | inline style | rgb(34 34 34 / 0.3) | ✓ |
| Heart stroke (unfavorited) | #FFFFFF | inline style | var(--color-shade-01) | ✓ |
| Heart fill (favorited) | #222222 (full) | inline style | var(--color-text) | ✓ |
| Dot 1 (active) | #FFFFFF | inline SVG attr | white | ✓ |
| Dots 2-5 (inactive) | #DDDDDD / Neutral 03 | inline SVG attr | #DDDDDD | ✓ |

## 7. Original Icons and Assets

| Asset | Source hash | Size / color | Notes |
|---|---|---|---|
| imgHeart | `f68c3df52dc504b479625514aee4ee6773879446.svg` | 24×24, fill #222222@30%, stroke white 2px | Not in my-assets; inline SVG |
| imgStar1 | `962426c60ef26d3a0050f76ef60ea8600ce77668.svg` | 13.99×13.36, fill #222222 | Inline SVG |
| imgGroup1 | `bee15707a33baeb59ed668c3828c0fbd19361b39.svg` | 49×6, dot1 white r3, dots2-4 #DDDDDD r3, dot5 #DDDDDD r2 | Inline SVG |
| imgLine16 | `35cc5e2c7613cd4ff1cbca468d501a04eac63834.svg` | 37×1 strikethrough line | Replaced by CSS text-decoration |
| imgEllipse16 | `b34419742f170453888eec039c58c390a2ca9962.svg` | 2×2 middle dot | Replaced by text "·" |

## 8. Public API and Behavior

| Prop | Type | Default | Behavior | Confirmed |
|---|---|---|---|---|
| `image` | string | `""` | `<img>` if provided, gray placeholder if empty | Confirmed |
| `title` | string | `""` | Semibold 14px, `--color-text`. E.g. "Private room in San Francisco" | Confirmed |
| `subtitle` | string | `""` | Regular 14px, `--color-neutral-08`, truncated with ellipsis. E.g. "Private Room & Balcony-Connected..." | Confirmed |
| `bedInfo` | string | `""` | Regular 14px, `--color-neutral-08`. E.g. "1 queen bed" | Confirmed |
| `dates` | string | `""` | Regular 14px, `--color-neutral-08`. E.g. "Oct 23 - 28" | Confirmed |
| `originalPrice` | string | `""` | Regular 14px, `--color-neutral-08`, with strikethrough. E.g. "$289" | Confirmed |
| `price` | string | `""` | Semibold 14px, `--color-text`. E.g. "$289" | Confirmed |
| `priceUnit` | string | `"night"` | Regular 14px after price | Confirmed |
| `totalPrice` | string | `""` | Regular 14px, `--color-neutral-08`, preceded by "·". E.g. "$120 total" | Confirmed |
| `rating` | number | `undefined` | Star + number + "(reviews)" at content top-right | Confirmed |
| `reviews` | number | `undefined` | Shown in parentheses after rating. E.g. "(484)" | Confirmed |
| `isFavorited` | boolean | `false` | Heart: false=outline, true=filled | Confirmed (Q-01) |
| `onFavoriteClick` | () => void | `undefined` | Called on heart button click | Confirmed (Q-01) |

## 9. Q&A and User Decisions

| Q ID | Question | Options | User answer | Status |
|---|---|---|---|---|
| Q-01 | Heart interaction — same as Card component? | **A)** isFavorited + onFavoriteClick controlled toggle (Recommended) **B)** No interaction, visual only | A: isFavorited + onFavoriteClick (AI proposal, chosen in chat) | resolved |
| Q-02 | Superhost badge — always shown or conditional? | **A)** Always shown (it's part of the discount card design) (Recommended) **B)** Conditional via `isSuperhost` boolean prop | A: Always shown (AI proposal, chosen in chat) | resolved |

## 10. Layout (from Figma 238:2461)

```
┌──────────────────────────────┐ 324px wide, no border, no shadow
│ [Superhost]            ♥     │ Image: 324×308, rounded 12px
│                              │ Badge: white bg, rounded 4px, top-left 16px
│                              │ Heart: 24×24, top-right 16px
│                              │
│           • • • • •          │ Dots: 49×6, centered, at y=294
├──────────────────────────────┤
│ Private room in San Francisco ★ │ Row 1: title semibold | star+rating+reviews right
│ Private Room & Balcony-...   │ Row 2: subtitle regular, truncated, --color-neutral-08
│ 1 queen bed                  │ Row 3: bed info regular, --color-neutral-08
│ Oct 23 - 28                 │ Row 4: dates regular, --color-neutral-08
│ $289  $289 night · $120 total│ Row 5: strike orig | bold discount + " night" | · + total
└──────────────────────────────┘ Total: 429px tall
```

**Spacing:**
- Image: 324×308, rounded 12px
- Content starts 16px below image (y=324)
- 4px gap between info rows (title, subtitle, bed, dates)
- 8px gap between info block and pricing row
- Pricing row: horizontal flex, items centered, gap between elements

**Typography:**
- All text: 14px, line-height 1 (100%)
- Title: semibold (weight 590), `--color-text`
- Subtitle/bed/dates/total: regular (weight 400), `--color-neutral-08`
- Original price: regular, `--color-neutral-08`, `text-decoration: line-through`
- Discounted price: semibold (weight 590), `--color-text`
- "night": regular, `--color-text`
- Rating + reviews: regular, `--color-text`

**Special elements:**
- Superhost badge: bg `--color-shade-01`, rounded `--radius-sm` (4px), padding 8px h / 4px v
- Subtitle: truncated with `text-overflow: ellipsis`, `overflow: hidden`, `white-space: nowrap`
- Middle dot "·": between discounted price and total price

## 11. Verification Plan

| Check | Expected | Method |
|---|---|---|
| Card renders at 324×429 | Image 324×308, content below, no border/shadow | Storybook, computed style |
| Superhost badge | White bg, rounded 4px, "Superhost" text, top-left of image | DOM, screenshot |
| Heart position and style | 24×24, top-right 16px, white stroke, #222222@30% fill | DOM, screenshot |
| Heart toggle | isFavorited=true → filled heart; click calls onFavoriteClick | Storybook play with fn() + userEvent |
| Star + rating + reviews right-aligned | Star, "4.91", "(484)" at content top-right | Computed style |
| Pricing line | Strikethrough original, bold discount, "·", total | DOM, visual |
| Subtitle truncation | Long text truncated with ellipsis | Storybook with long subtitle |
| Carousel dots | Dot1 white, dots2-5 #DDDDDD, dot5 r=2 | DOM inspection |
| Tab focus on heart | Heart button focusable, 2px --color-primary outline on :focus-visible | Tab in Storybook |
| Token compliance | No raw color literals in CSS | `pnpm ds:guard` |

**Required commands:** `pnpm ai:check DiscountCard`, `pnpm ai:verify DiscountCard`, `pnpm typecheck`, `pnpm ds:guard`

## 12. User Review

- User modifications/decisions: Q-01 → isFavorited + onFavoriteClick; Q-02 → always shown
- Approved revision: —
- Conditions before implementation: none (all questions resolved)
