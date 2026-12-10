# Plan

## Design system (Storybook)

### Brand

- Figma file: https://www.figma.com/design/zrqq2F92iVtCoxKzj4b8Pm/testing-Airbnb-UI-Kit--Community-?node-id=389-2752
- Mood words: clean, modern, travel

### Token intent

- Main action: Airbnb Rausch (#FF385C) for primary buttons and links
- Text: Dark (#222222) for primary, medium gray (#717171) for secondary
- Notes from the documents: Colors already imported from Airbnb Figma. 80px margins, 12px card corners, fully round chips.

### Parts

| Part | Used for | Stories / FR |
|---|---|---|
| Button | Search button, Show more button | FR-001, FR-006 |
| Tabs | Service tabs (All, Homes, Hotels...), Inspiration tabs | FR-006 |
| Card | Stay cards, Reservation cards | FR-003, FR-004 |
| Search | Hero search bar | FR-001 |
| TextInput | Where, Check-in, Check-out, Who fields | FR-001 |
| Icon | Globe icon, heart icon, social icons | FR-005 |
| IconButton | Globe button, menu button | Header |
| Link | Footer links, Inspiration place links | FR-006 |
| Tag | Filter chips (Hotels, Motel, Guesthouse, Resort) | FR-003 |
| Text | All headings, labels, body text | All sections |

## Website

### Pages

| Page | Route | Title | What it's for | Stories / FR |
|---|---|---|---|---|
| Home | / | Home | Search stays, view reservations, browse inspiration | Story 1-4, FR-001 to FR-006 |

### Sections and copy

#### Home (/)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | IconButton, Link, Icon | "Become a Host" |
| Hero | Tabs, TextInput, Button | "Start Your Trip with Airbnb", tabs: "All", "Homes", "Hotels", "Experience", "Services", fields: "Where" / "Search destinations", "Check-in" / "Add dates", "Check-out" / "Add dates", "Who" / "Add guests" |
| Your reservations | Card | "Your reservation", "CANCELED", "Reservation code:" |
| Stay in Seoul | Tag, Card, Icon | "Stay in Seoul", chips: "Hotels", "Motel", "Guesthouse", "Resort" |
| Inspiration | Tabs, Link, Button | "Inspiration for future getaways", tabs: "Popular", "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", "Travel tips & inspiration", "Airbnb-friendly apartments", "Show more" |
| Footer | Link, Icon | "Support", "Hosting", "Airbnb", "© 2026 Airbnb, Inc.", "Privacy", "Terms", "Your Privacy Choices", "English (US)", "₩ KRW" |

### Data and actions

- Hero search: filters stay cards by destination (demo data)
- Stay card heart: toggles favorite state (not saved after reload)
- Service tabs: changes selected tab (no other action)
- Stay type chips: changes selected chip (cards don't change)
- Inspiration tabs: changes selected tab (list doesn't change)
- All other buttons/links: display only, no action
