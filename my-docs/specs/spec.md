# Spec: Airbnb-style Travel Site

## User stories

### Story 1 — Search for stays (Priority: P1)

As a traveler, I want to search for stays by destination so that I can find accommodation in a specific place.

Why P1: Core functionality — users need to find stays.

Acceptance scenarios:

1. Given I am on the Home page, When I type a place in the "Where" field and click search, Then only stays matching that place are shown.
2. Given I typed a place that has no matching stays, When I click search, Then "No stays found." is displayed.

### Story 2 — View reservations (Priority: P1)

As a traveler, I want to see my upcoming reservations so that I can access my booking details.

Why P1: Users need to see their booked stays.

Acceptance scenarios:

1. Given I am on the Home page, When I look at the "Your reservations" section, Then I see my reservation cards with status, stay name, and reservation code.
2. Given there are more than 3 reservations, When I view the section, Then the row scrolls sideways to show all cards.

### Story 3 — Browse stays by type (Priority: P2)

As a traveler, I want to filter stays by type (Hotels, Motel, Guesthouse, Resort) so that I can find the accommodation style I prefer.

Acceptance scenarios:

1. Given I am on the Home page, When I click a chip like "Hotels", Then that chip becomes selected.

### Story 4 — Browse inspiration (Priority: P2)

As a traveler, I want to browse popular destinations so that I can plan future trips.

Acceptance scenarios:

1. Given I am on the Home page, When I scroll to the Inspiration section, Then I see place links organized by category tabs.
2. Given I click a tab like "Popular", When the tab is selected, Then that tab becomes highlighted.

## Edge cases

- No matching stays: show "No stays found." message
- More than 3 reservations: horizontal scroll
- More than 12 inspiration places: "Show more" button

## Functional requirements

- FR-001: The site MUST show a search bar with Where, Check-in, Check-out, and Who fields
- FR-002: Users MUST be able to type a destination and filter stays
- FR-003: The site MUST display reservation cards with status, stay name, and reservation code
- FR-004: The site MUST display stay cards with picture, place, dates, price, and rating
- FR-005: Users MUST be able to click a heart icon to favorite a stay (not saved after reload)
- FR-006: The site MUST show inspiration place links organized by category tabs

## Key entities

- Stay card: picture, place, area, dates, price per night, rating, heart (favorite)
- Reservation card: picture, status, stay name, reservation code
- Inspiration place: place name, small text (type of rentals)

## Success criteria

- SC-001: User can search for stays by destination
- SC-002: User can view their reservations
- SC-003: User can browse stays in Seoul
- SC-004: User can browse inspiration destinations

## Clarifications

### Session 2026-12-08

- (no questions answered yet)
