---
kind: tokens
revision: 3
status: approved
source_url: https://www.figma.com/design/lF8T1uy9QbYOwXSox7FDAn/Airbnb-UI-Kit--Community---Copy-?node-id=245-3518&m=dev
palette_hash: 4fd170eb2b11eb08b4dc07d08846ba4b96e23f6a928301bd6154444dd60f7f1d
content_hash: ce7c6e50c37c0917d157e38e386ecf747a16ce58a5f3853e76f638ae65de8cff
open_questions: 0
---
# Color Role Assignments

Color and text plans do not add `source_kind`/`source_ref` for component plans. Header uses only template fields. `source_url` is the imported node link.

Text styles are kept as defaults. Only change them via `docs/templates/typography-plan.md`.

Figma file/node and import time:
- File: Airbnb UI Kit (Community)
- Node: 245:3518
- Imported: 2026-11-19T04:41:52.324Z

Semantic roles already declared in Figma are not reassigned.
Primitive names and values come from the imported token calculation. Multiple roles may use the same primitive with justification.
Node column uses imported Figma node numbers (e.g., `245:3518`), not variable IDs.
Mappings not declared as semantic roles in Figma are AI proposals. First draft keeps `open_questions: 1` or higher.

<!-- token-mappings:start -->
| Role | Primitive | Figma Node | Value | Reason |
|---|---|---|---|---|
| bg | shade-01 | 245:3518 | #FFFFFF | White is the main page background in Airbnb's system |
| surface | neutral-01 | 245:3518 | #F7F7F7 | Light gray for cards and surface elements |
| surface-raised | shade-01 | 245:3518 | #FFFFFF | Elevated surfaces use white for contrast |
| border | neutral-03 | 245:3518 | #DDDDDD | Medium-light gray for default borders |
| border-strong | neutral-06 | 245:3518 | #B0B0B0 | Stronger gray for emphasis borders |
| text | shade-02 | 245:3518 | #222222 | Near-black for primary text |
| text-secondary | neutral-07 | 245:3518 | #717171 | Medium gray for secondary text |
| text-disabled | neutral-05 | 245:3518 | #C2C2C2 | Light gray for disabled text |
| primary | primary-02 | 245:3518 | #FF385C | Airbnb's signature Rausch color for primary actions |
| primary-hover | primary-01 | 245:3518 | #F6475F | Slightly darker shade for hover state |
| primary-active | accent-02 | 245:3518 | #D03660 | Darker pink for active/pressed state |
| on-primary | shade-01 | 245:3518 | #FFFFFF | White text on primary buttons |
| danger | error-02 | 245:3518 | #C13515 | Dark red for error and danger states |
| success | discounts | 245:3518 | #008A05 | Green for success states (repurposed from discounts) |
| warning | accent-01 | 245:3518 | #F6D7DF | Light pink as warning (no orange/yellow in palette) |
| info | link | 245:3518 | #004CC4 | Blue for informational messages |
<!-- token-mappings:end -->

<!-- token-contrast:start -->
Normal text needs 4.5:1; disabled text is exempt. Colors are never adjusted automatically.
| Text | Background | Contrast | Result |
|---|---|---|---|
| text | bg | 15.91:1 | pass |
| text | surface | 14.85:1 | pass |
| text | surface-raised | 15.91:1 | pass |
| text-secondary | bg | 4.88:1 | pass |
| text-secondary | surface | 4.56:1 | pass |
| text-secondary | surface-raised | 4.88:1 | pass |
| text-disabled | bg | 1.78:1 | disabled (exempt) |
| text-disabled | surface | 1.66:1 | disabled (exempt) |
| text-disabled | surface-raised | 1.78:1 | disabled (exempt) |
| on-primary | primary | 3.52:1 | warning |
| on-primary | primary-hover | 3.51:1 | warning |
| on-primary | primary-active | 4.80:1 | pass |
| danger | bg | 5.54:1 | pass |
| danger | surface | 5.18:1 | pass |
| warning | bg | 1.34:1 | warning |
| warning | surface | 1.25:1 | warning |
| success | bg | 4.53:1 | pass |
| success | surface | 4.23:1 | warning |
| info | bg | 7.42:1 | pass |
| info | surface | 6.92:1 | pass |
<!-- token-contrast:end -->

## Review

- Q: Use these color role assignments? → A: Use these roles (Recommended) (AI proposal, chosen in chat)
- All 16 role mappings approved as proposed.
- Record student's actual chat answers and corresponding roles, then reduce open_questions to 0 only after reflection. AI does not answer or remove questions independently.
- `pnpm ds:apply-token-plan --prepare` fixes the contrast table and hashes. This command is not approved.
- Ask questions via `ask_user_question` choices; AI records answers as `Q: … → A: … (chosen in chat)`. After preparation, AI summarizes role→color briefly in chat and asks for approval with "Approve revision N" / "Change something". Only after student approves does AI write `status: approved` and run `pnpm ds:apply-token-plan`. Student does not open or edit this file. JSON is not edited directly.
- Content changes after approval require a new revision and re-review. AI does not write approved without student's approval choice.
