---
kind: typography
revision: 1
status: review-required
source_url: https://www.figma.com/design/LNrHXIqnBSTcSBrpPVFcMj/-asg2--Airbnb-web-ui?node-id=245-3518&m=dev
typography_hash: pending
base_hash: pending
content_hash: pending
open_questions: 0
font_check: confirmed
---
# Typography Change Plan

Figma file/node/read time:
- File: Airbnb Web UI (LNrHXIqnBSTcSBrpPVFcMj)
- Node: 245:3517
- Imported: 2026-12-08

## Figma Text Styles

**Body Copy:**
- 12pt Regular: SF Pro, Regular, 12px, 400, lineHeight: 100
- 12pt Semibold: SF Pro, Semibold, 12px, 590, lineHeight: 100
- 13pt Regular: SF Pro, Regular, 13px, 400, lineHeight: 100
- 13pt Semibold: SF Pro, Semibold, 13px, 590, lineHeight: 100
- 14pt Regular: SF Pro, Regular, 14px, 400, lineHeight: 100
- 14pt Semibold: SF Pro, Semibold, 14px, 590, lineHeight: 100
- 16pt Regular: SF Pro, Regular, 16px, 400, lineHeight: 100
- 16pt Semibold: SF Pro, Semibold, 16px, 590, lineHeight: 100
- 18pt Regular: SF Pro, Regular, 18px, 400, lineHeight: 24px
- 18pt Medium: SF Pro, Medium, 18px, 510, lineHeight: 24px
- 18pt Semibold: SF Pro, Semibold, 18px, 590, lineHeight: 100

**Micro Text:**
- 10pt Semibold: SF Pro, Semibold, 10px, 590, lineHeight: 100

**Header:**
- 22pt Regular: SF Pro, Regular, 22px, 400, lineHeight: 100
- 22pt Semibold: SF Pro, Semibold, 22px, 590, lineHeight: 100

## Proposed Token Mappings

<!-- typography-mappings:start -->
| Existing CSS token | Figma style name | Field | Original value | Unit/reference confirmed | Reason |
|---|---|---|---|---|---|
| --font-sans | Body Copy/16pt Regular | family | "SF Pro" | System font on macOS/iOS | Main font family for Airbnb design |
<!-- typography-mappings:end -->

**Note:** Only the font family is being changed to SF Pro. All other typography tokens (--text-body-1, --text-body-2, --text-title, weights, line heights) remain unchanged from the current defaults. The 16 imported text styles are available as --text-type-* tokens for future use.

## Questions

| Question | Options/impact | Student answer | Status |
|---|---|---|---|
| Main font family | SF Pro (system font) vs keep current system-ui | SF Pro | resolved |
| Line height units | Percent/pixel as shown vs keep current defaults | Percent/pixel as shown | resolved |

Q: Which font family should be the main font? → A: SF Pro (chosen in chat)
Q: How should line heights be interpreted? → A: Percent/pixel as shown (chosen in chat)

## Font Check

Student confirms: The chosen font shows as `Loaded` in Storybook → Foundation → Typography, or it's a system font. If neither, the browser will show a fallback font to visitors.

## Review

- After answering questions, set `open_questions: 0`
- Run `pnpm ds:apply-token-plan docs/plans/typography.md --prepare` to calculate hashes
- AI summarizes changes in chat and asks "Approve revision N" / "Change something"
- Only after student approves does AI set `status: approved` and apply
