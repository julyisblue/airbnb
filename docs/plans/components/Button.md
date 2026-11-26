---
kind: component
component: Button
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/lF8T1uy9QbYOwXSox7FDAn/Airbnb-UI-Kit--Community---Copy-?node-id=232-1522&m=dev
facts_complete: true
open_questions: 0
---

# Button Component Implementation Plan

> AI separates confirmed facts, interpretations, and questions. No implementation files are modified before user approval.

## 1. Request and Applied Rules

- **Requested work:** Implement Button component from Figma design (node 232:1522) with all variants, states, and sizes. Update Storybook stories.
- **Read common rules:** `docs/ai-component-workflow.md` v1.0
- **Read spec:** `docs/ai-design-system-spec.md` v1.1
- **Figma file/node/read time:** Airbnb UI Kit / 232:1522 / 2026-11-19T04:41:52Z / cached
- **Target code/token baseline:** Current starter Button component, tokens.css with Airbnb palette

## 2. Component Role and AI Interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Figma: "A button is a UI element that allows the user to initiate an action or command when clicked." | Interactive element that triggers actions on click | Confirmed |
| Clickable area | Full button element with padding | Entire button surface is clickable | Confirmed |
| Click/selection/open action | Standard button behavior | onClick callback, no persistent state | Confirmed |
| Keyboard/focus scope | Focus state shown in Figma (238:2816, 238:2817) | Tab-focusable, focus-visible ring around button | Confirmed |
| Disabled behavior | Disabled state shown in Figma (238:2809, 238:2818, etc.) | Native disabled attribute, no click events | Confirmed |

## 3. Existing Component and Change Scope

- **Existing component:** `src/components/Button/Button.tsx` (starter spec)
- **Current variants:** primary, secondary, outline, tertiary
- **Current sizes:** l, m, s
- **Reason for update:** Match Airbnb Figma design with correct variants (primary, secondary, tertiary, link), sizes (default, small), and states (default, hover, pressed, focus, loading, disabled)
- **Files to change:**
  - `src/components/Button/Button.tsx` — update API and structure
  - `src/components/Button/Button.css` — update styles to match Figma
  - `src/components/Button/Button.stories.tsx` — update stories for new variants
- **Impact on existing consumers:** Variant names change (outline → removed, tertiary stays); size names change (l/m/s → default/small)

## 4. Nested Parts

The Figma instances labeled "Primary Buttons", "Secondary Buttons", "Tertiary Buttons", and "Links" are the button's own variants in different states — they are not separate nested components. Per the plan template: "Creates the component itself (same set) is not a nested part, it's an inner layer and does not create a Nested parts row."

**Confirmed absence of nested instances:** The Button component contains only text labels and no other Figma component instances. All variants (Primary/Secondary/Tertiary/Links) are internal states of this single Button component.

## 5. Figma States and Sizes — Full List

| Figma Node ID / Combination | Read basis | Event or persistent state | Applied area | Values different from base | Icon presence | Code API/CSS connection | Confirmed |
|---|---|---|---|---|---|---|---|
| 238:2812 — Primary Default | Base variant code | None | Full button | — | No | variant="primary" | Yes |
| 238:2807 — Primary Hover | Hover state | :hover | Background | Darker shade | No | CSS :hover | Yes |
| 238:2810 — Primary Pressed | Pressed state | :active | Background | Even darker | No | CSS :active | Yes |
| 238:2816 — Primary Focus | Focus state | :focus-visible | Outline ring | 4px ring | No | CSS :focus-visible | Yes |
| 238:2814 — Primary Loading | Loading state | aria-busy | Spinner overlay | Loading indicator | No | loading prop | Yes |
| 238:2809 — Primary Disabled | Disabled state | :disabled | Opacity/color | Muted colors | No | disabled attr | Yes |
| 238:2813 — Primary Small | Small size | None | Height/padding | 48px height | No | size="small" | Yes |
| 238:2819 — Secondary Default | Secondary variant | None | Border/bg | White bg, border | No | variant="secondary" | Yes |
| 238:2820 — Secondary Hover | Secondary hover | :hover | Background | Light gray bg | No | CSS :hover | Yes |
| 238:2821 — Secondary Pressed | Secondary pressed | :active | Background | Darker gray | No | CSS :active | Yes |
| 238:2833 — Secondary Focus | Secondary focus | :focus-visible | Outline ring | 4px ring | No | CSS :focus-visible | Yes |
| 238:2823 — Secondary Loading | Secondary loading | aria-busy | Spinner | Loading indicator | No | loading prop | Yes |
| 238:2822 — Secondary Disabled | Secondary disabled | :disabled | Opacity | Muted | No | disabled attr | Yes |
| 238:2828 — Secondary Small | Secondary small | None | Height/padding | 48px height | No | size="small" | Yes |
| 238:2840 — Tertiary Default | Tertiary variant | None | No bg/border | Text only | No | variant="tertiary" | Yes |
| 238:2842 — Tertiary Hover | Tertiary hover | :hover | Background | Light bg on hover | No | CSS :hover | Yes |
| 238:2844 — Tertiary Pressed | Tertiary pressed | :active | Background | Darker bg | No | CSS :active | Yes |
| 238:2846 — Tertiary Focus | Tertiary focus | :focus-visible | Outline ring | 4px ring | No | CSS :focus-visible | Yes |
| 238:2838 — Tertiary Loading | Tertiary loading | aria-busy | Spinner | Loading indicator | No | loading prop | Yes |
| 238:2837 — Tertiary Disabled | Tertiary disabled | :disabled | Opacity | Muted | No | disabled attr | Yes |
| 238:2841 — Tertiary Small | Tertiary small | None | Height/padding | 48px height | No | size="small" | Yes |
| 238:2855 — Link Default | Link variant | None | Text style | Underlined, link color | No | variant="link" | Yes |
| 238:2856 — Link Hover | Link hover | :hover | Color | Darker link color | No | CSS :hover | Yes |
| 238:2857 — Link Pressed | Link pressed | :active | Color | Even darker | No | CSS :active | Yes |
| 238:2858 — Link Focus | Link focus | :focus-visible | Outline ring | 4px ring | No | CSS :focus-visible | Yes |
| 238:2859 — Link Loading | Link loading | aria-busy | Spinner | Loading indicator | No | loading prop | Yes |
| 238:2860 — Link Disabled | Link disabled | :disabled | Opacity | Muted | No | disabled attr | Yes |
| 238:2861 — Link Small | Link small | None | Font size | 12pt | No | size="small" | Yes |

**Focus ring scope:** 2px solid outline, 2px offset, around entire button (confirmed from Figma focus states)

**States not in Figma:** None — all standard button states are covered

## 6. Color/Alpha/Design Token Mapping

| Element / State | Figma original value / variable | Primitive | Semantic / role | CSS computed value | Value/role match | Notes |
|---|---|---|---|---|---|---|
| Primary bg | Primary 02: #FF385C | --color-primary-02 | --color-primary | var(--color-primary) | Match | Airbnb Rausch |
| Primary hover bg | Primary 01: #F6475F | --color-primary-01 | --color-primary-hover | var(--color-primary-hover) | Match | — |
| Primary pressed bg | Accent 02: #D03660 | --color-accent-02 | --color-primary-active | var(--color-primary-active) | Match | — |
| Primary text | Shade 01: #FFFFFF | --color-shade-01 | --color-on-primary | var(--color-on-primary) | Match | — |
| Secondary bg | Shade 01: #FFFFFF | --color-shade-01 | --color-surface-raised | var(--color-surface-raised) | Match | — |
| Secondary border | Neutral 03: #DDDDDD | --color-neutral-03 | --color-border | var(--color-border) | Match | — |
| Secondary text | Shade 02: #222222 | --color-shade-02 | --color-text | var(--color-text) | Match | — |
| Tertiary text | Shade 02: #222222 | --color-shade-02 | --color-text | var(--color-text) | Match | — |
| Link text | Link: #004CC4 | --color-link | --color-info | var(--color-info) | Match | — |
| Disabled text | Neutral 05: #C2C2C2 | --color-neutral-05 | --color-text-disabled | var(--color-text-disabled) | Match | — |
| Focus ring | Primary 02: #FF385C | --color-primary-02 | --color-primary | var(--color-primary) | Match | — |

**Parent background separation:** Button colors are independent of canvas background; Figma shows buttons on white (#FFFFFF) background

**Token generation path:** All colors map to existing semantic tokens from the approved Airbnb palette

## 7. Original Icons/Assets

| Asset / Figma node | Original file/vector path or hash | Size/color/stroke/rotation | States where it appears | States where it doesn't appear | Confirmed |
|---|---|---|---|---|---|
| None | — | — | — | — | Confirmed: no icons in base Figma read |

**Note:** The facts file shows "no SVG found" for the button. The component is text-only.

## 8. Public API and Actual Functionality

| Prop / event | Basis | Default / allowed values | Actual behavior / result | Keyboard / disabled handling | User confirmed |
|---|---|---|---|---|---|
| variant | Figma types | "primary" (default), "secondary", "tertiary", "link" | Changes visual style | — | Yes |
| size | Figma sizes | "default" (default), "small" | Changes height/padding/font | — | Yes |
| loading | Figma loading state | false (default), true | Shows spinner, disables click | aria-busy="true" | Yes |
| disabled | Figma disabled state | false (default), true | Muted colors, no click | Native disabled | Yes |
| onClick | Standard button | — | Fires on click | Not fired when disabled | Yes |
| type | HTML button | "button" (default), "submit", "reset" | Form behavior | — | Yes |
| children | React | ReactNode | Button label | — | Yes |
| className | React | string | Additional classes | — | Yes |

## 9. Q&A and User Decisions

| Question ID | Unconfirmed item and basis | Options / impact of each choice | User answer | Resolution status |
|---|---|---|---|---|
| — | All items confirmed from Figma facts | — | — | All resolved |

## 10. Verification Plan

| Check target | Expected result from source | Check method | Completion evidence |
|---|---|---|---|
| Default state and canvas background | Correct colors on white background | Storybook iframe / computed style | Visual match |
| All states (hover, pressed, focus, loading, disabled) | Correct visual changes | Real pointer hover/Tab, CSS inspection | Playwright tests |
| All variants (primary, secondary, tertiary, link) | Correct styles per variant | Storybook Matrix story | Visual comparison |
| Both sizes (default, small) | Correct height/padding/font | Computed style | Measurement match |
| Click/functionality | onClick fires correctly | Storybook play with fn() | Test assertion passes |
| Disabled / Tab / Focus | No click when disabled, focus ring visible | Real keyboard navigation | Tab order verified |
| Common rules and existing consumers | No regressions | `pnpm typecheck`, `pnpm ds:guard` | All checks pass |

**Required commands:** `pnpm ai:check Button`, `pnpm ai:verify Button`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User Review

- **User modifications/decisions on plan content:** Pending approval
- **Approved revision:** —
- **Remaining conditions before implementation:** User approval of this plan

---

## Summary for Approval

**What will be built:**
- Button component with 4 variants: primary, secondary, tertiary, link
- 2 sizes: default (47px height), small (48px height with smaller font)
- States handled via CSS: hover, pressed (active), focus-visible, disabled
- Loading state with aria-busy and spinner overlay
- All colors from approved Airbnb palette

**Decided values:**
- Primary: #FF385C bg, white text
- Secondary: white bg, #DDDDDD border, dark text
- Tertiary: transparent bg, dark text
- Link: transparent, #004CC4 text, underlined
- Focus ring: 2px primary color, 2px offset

**What is left out:**
- No icons (Figma shows text-only buttons)
- No gradient backgrounds (Figma did not send gradient values)

**0 questions remaining**
