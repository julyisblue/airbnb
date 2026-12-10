---
kind: page
site: Airbnb
revision: 13
status: approved
source_ref: my-docs/specs/plan.md; my-website/figma/Home.png
facts_complete: true
open_questions: 0
---

# Website assembly plan

```page-spec
{
  "title": "Airbnb",
  "locale": "en",
  "catalog": {
    "Button": {
      "codeHash": "59623e863264ffa475e45926cf027903c74c66f78701f6ae0dd4d29d83999c3d",
      "cssHash": "a5dcbeeb6c139165f749ba4e1e8e7c28058f9cd87ca5dfa8519ecf78729cd8fb",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "f17691edd33adb0d2c2dcc7e9227588d5a98c18b030427396e8a1e62d2d19328"
    },
    "Tabs": {
      "codeHash": "17af55844dab84a292b5a4b3ea3587668bca8655d20a3e1cb3856d96a4963ba4",
      "cssHash": "0a09328c73b881c3275b61a03e9b0608101c65241adda164c5ffa3901f110398",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "f17691edd33adb0d2c2dcc7e9227588d5a98c18b030427396e8a1e62d2d19328"
    },
    "Card": {
      "codeHash": "70c727957fece9e06ecb33a60dd7596e9e3b33444a3329801c0e9f0c6361c7f7",
      "cssHash": "10c3725adf81b37eb8b7dee8d6b909073c82f098b1c8988cd30458bf0c717891",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "f17691edd33adb0d2c2dcc7e9227588d5a98c18b030427396e8a1e62d2d19328"
    },
    "TextInput": {
      "codeHash": "ea7aa66f550dfb462c51c3a8bba93d44925e424fd360d5579c01af4550d4561d",
      "cssHash": "390cc18d732cd02b6ca7808d86443abf2c24fc98af785fbd95a03823aeab00b2",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "f17691edd33adb0d2c2dcc7e9227588d5a98c18b030427396e8a1e62d2d19328"
    },
    "Icon": {
      "codeHash": "b1dea3d1ba435fed9971acfdfcfabc13406de26beaf0b48f038178cceeb3a525",
      "cssHash": "90618475f26ad96e8828c508cc9ea804b463da82c89814896a777d24834fe580",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "f17691edd33adb0d2c2dcc7e9227588d5a98c18b030427396e8a1e62d2d19328"
    },
    "IconButton": {
      "codeHash": "74a18609328cc083136d57b58a26fec89587b54e70de3fad5944bcb6487a9068",
      "cssHash": "a27e8a6f1ab6702d959f2edc200e965706d18d29a474486e29f47995835e56c8",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "f17691edd33adb0d2c2dcc7e9227588d5a98c18b030427396e8a1e62d2d19328"
    },
    "Link": {
      "codeHash": "9f173f62eeda46e00879a04169e253ca60ed733bdb9a40abd07a84319c6b7206",
      "cssHash": "b366b4d82603603d34e33c7733be2185ef0f163c1b6da7f22616a14a7a9b48bc",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "f17691edd33adb0d2c2dcc7e9227588d5a98c18b030427396e8a1e62d2d19328"
    },
    "Tag": {
      "codeHash": "6942312f4c3e594dccfb359cd3a1a35588dcb9cd3817995dc4db473ba9b3a74b",
      "cssHash": "a409b276e70a6b728991eadcc194764fd530b1abfbb1002bad4971885d816292",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "f17691edd33adb0d2c2dcc7e9227588d5a98c18b030427396e8a1e62d2d19328"
    },
    "Text": {
      "codeHash": "6a4988876058e71f062874b336212e9d0be9833fcec2949a77409f5818013fd7",
      "cssHash": "3324044cee78fc329d9cb2df9e9a6eeb153eef8c25f168a79ff797f875a43b5d",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "f17691edd33adb0d2c2dcc7e9227588d5a98c18b030427396e8a1e62d2d19328"
    }
  },
  "pages": [
    {
      "name": "Home",
      "path": "/",
      "title": "Home",
      "evidence": "my-docs/specs/plan.md; my-website/figma/Home.png",
      "responsive": "Desktop 1440px source",
      "sections": [
        {
          "id": "header",
          "items": [
            { "id": "header-logo", "component": "Text", "props": { "as": "span", "variant": "title" }, "states": ["default"], "children": ["Airbnb"] },
            { "id": "header-become-host", "component": "Link", "props": { "variant": "default", "size": "md" }, "states": ["default"], "children": ["Become a Host"] },
            { "id": "header-globe", "component": "IconButton", "props": { "variant": "ghost", "size": "md", "label": "Choose language" }, "states": ["default"] },
            { "id": "header-menu", "component": "IconButton", "props": { "variant": "ghost", "size": "md", "label": "Main menu" }, "states": ["default"], "children": [{ "id": "header-menu-icon", "component": "Icon", "props": { "name": "close", "size": "md" }, "states": ["default"] }] }
          ]
        },
        {
          "id": "hero",
          "items": [
            { "id": "hero-title", "component": "Text", "props": { "as": "h1", "variant": "title" }, "states": ["default"], "children": ["Start Your Trip with Airbnb"] },
            { "id": "hero-tabs", "component": "Tabs", "props": { "variant": "line", "size": "md" }, "states": ["default"] },
            { "id": "search-where", "component": "TextInput", "props": { "size": "lg", "label": "Where", "placeholder": "Search destinations" }, "states": ["default"] },
            { "id": "search-checkin", "component": "TextInput", "props": { "size": "lg", "label": "Check-in", "placeholder": "Add dates" }, "states": ["default"] },
            { "id": "search-checkout", "component": "TextInput", "props": { "size": "lg", "label": "Check-out", "placeholder": "Add dates" }, "states": ["default"] },
            { "id": "search-who", "component": "TextInput", "props": { "size": "lg", "label": "Who", "placeholder": "Add guests" }, "states": ["default"] },
            { "id": "search-button", "component": "IconButton", "props": { "variant": "primary", "size": "lg", "label": "Search" }, "states": ["default"], "children": [{ "id": "search-button-icon", "component": "Icon", "props": { "name": "search", "size": "lg" }, "states": ["default"] }] }
          ]
        },
        {
          "id": "reservations",
          "items": [
            { "id": "reservations-title", "component": "Text", "props": { "as": "h2", "variant": "title" }, "states": ["default"], "children": ["Your reservations"] },
            { "id": "reservation-card", "component": "Card", "props": { "variant": "reservation", "location": "Seoul National University Garden", "checkIn": "2/6/2023", "checkOut": "2/11/2023", "guests": "1 guest" }, "states": ["default"] }
          ]
        },
        {
          "id": "stay",
          "items": [
            { "id": "stay-title", "component": "Text", "props": { "as": "h2", "variant": "title" }, "states": ["default"], "children": ["Stay in Seoul"] },
            { "id": "chip-hotels", "component": "Tag", "props": { "tone": "neutral", "size": "md" }, "states": ["default"], "children": ["Hotels"] },
            { "id": "chip-motel", "component": "Tag", "props": { "tone": "neutral", "size": "md" }, "states": ["default"], "children": ["Motel"] },
            { "id": "chip-guesthouse", "component": "Tag", "props": { "tone": "neutral", "size": "md" }, "states": ["default"], "children": ["Guesthouse"] },
            { "id": "chip-resort", "component": "Tag", "props": { "tone": "neutral", "size": "md" }, "states": ["default"], "children": ["Resort"] },
            { "id": "stay-card-1", "component": "Card", "props": { "variant": "default", "location": "Seoul", "area": "City center", "dates": "Mar 1–6", "price": "$289", "priceUnit": "night", "rating": 4.91 }, "states": ["default"] },
            { "id": "stay-card-2", "component": "Card", "props": { "variant": "default", "location": "Seoul", "area": "Gangnam", "dates": "Mar 5–10", "price": "$199", "priceUnit": "night", "rating": 4.85 }, "states": ["default"] },
            { "id": "stay-card-3", "component": "Card", "props": { "variant": "default", "location": "Seoul", "area": "Hongdae", "dates": "Mar 10–15", "price": "$159", "priceUnit": "night", "rating": 4.78 }, "states": ["default"] },
            { "id": "stay-card-4", "component": "Card", "props": { "variant": "default", "location": "Seoul", "area": "Itaewon", "dates": "Mar 15–20", "price": "$229", "priceUnit": "night", "rating": 4.92 }, "states": ["default"] }
          ]
        },
        {
          "id": "inspiration",
          "items": [
            { "id": "inspiration-title", "component": "Text", "props": { "as": "h2", "variant": "title" }, "states": ["default"], "children": ["Inspiration for future getaways"] },
            { "id": "inspiration-tabs", "component": "Tabs", "props": { "variant": "line", "size": "sm" }, "states": ["default"] },
            { "id": "inspiration-subtitle", "component": "Text", "props": { "as": "p", "variant": "body", "tone": "secondary" }, "states": ["default"], "children": ["Travel tips & inspiration"] },
            { "id": "inspiration-airbnb", "component": "Text", "props": { "as": "p", "variant": "body" }, "states": ["default"], "children": ["Airbnb-friendly apartments"] },
            { "id": "link-washington", "component": "Link", "props": { "variant": "default" }, "states": ["default"], "children": ["Washington — Apartment rentals"] },
            { "id": "link-palm-beach", "component": "Link", "props": { "variant": "default" }, "states": ["default"], "children": ["West Palm Beach — Cottage rentals"] },
            { "id": "link-savannah", "component": "Link", "props": { "variant": "default" }, "states": ["default"], "children": ["Savannah — Villa rentals"] },
            { "id": "link-manhattan", "component": "Link", "props": { "variant": "default" }, "states": ["default"], "children": ["Manhattan — Vacation rentals"] },
            { "id": "link-kansas", "component": "Link", "props": { "variant": "default" }, "states": ["default"], "children": ["Kansas City — Apartment rentals"] },
            { "id": "link-destin", "component": "Link", "props": { "variant": "default" }, "states": ["default"], "children": ["Destin — House rentals"] },
            { "id": "link-amsterdam", "component": "Link", "props": { "variant": "default" }, "states": ["default"], "children": ["Amsterdam — Cabin rentals"] },
            { "id": "link-petersburg", "component": "Link", "props": { "variant": "default" }, "states": ["default"], "children": ["St. Petersburg — Vacation rentals"] },
            { "id": "link-vegas", "component": "Link", "props": { "variant": "default" }, "states": ["default"], "children": ["Las Vegas — House rentals"] },
            { "id": "link-cartagena", "component": "Link", "props": { "variant": "default" }, "states": ["default"], "children": ["Cartagena — Villa rentals"] },
            { "id": "link-milan", "component": "Link", "props": { "variant": "default" }, "states": ["default"], "children": ["Milan — Condo rentals"] },
            { "id": "link-pocono", "component": "Link", "props": { "variant": "default" }, "states": ["default"], "children": ["Pocono Mountains — Monthly Rentals"] },
            { "id": "link-sacramento", "component": "Link", "props": { "variant": "default" }, "states": ["default"], "children": ["Sacramento — Apartment rentals"] },
            { "id": "link-jersey", "component": "Link", "props": { "variant": "default" }, "states": ["default"], "children": ["Jersey City — House rentals"] },
            { "id": "link-broken", "component": "Link", "props": { "variant": "default" }, "states": ["default"], "children": ["Broken Bow — Cottage rentals"] },
            { "id": "link-osaka", "component": "Link", "props": { "variant": "default" }, "states": ["default"], "children": ["Osaka — House rentals"] },
            { "id": "link-sarasota", "component": "Link", "props": { "variant": "default" }, "states": ["default"], "children": ["Sarasota — House rentals"] },
            { "id": "show-more", "component": "Button", "props": { "variant": "link", "size": "default" }, "states": ["default"], "children": ["Show more"] }
          ]
        },
        {
          "id": "footer",
          "items": [
            { "id": "footer-support-title", "component": "Text", "props": { "as": "h3", "variant": "title" }, "states": ["default"], "children": ["Support"] },
            { "id": "footer-help", "component": "Link", "props": { "variant": "default" }, "states": ["default"], "children": ["Help Center"] },
            { "id": "footer-safety", "component": "Link", "props": { "variant": "default" }, "states": ["default"], "children": ["Get help with a safety issue"] },
            { "id": "footer-aircover", "component": "Link", "props": { "variant": "default" }, "states": ["default"], "children": ["AirCover"] },
            { "id": "footer-insurance", "component": "Link", "props": { "variant": "default" }, "states": ["default"], "children": ["Travel insurance"] },
            { "id": "footer-discrimination", "component": "Link", "props": { "variant": "default" }, "states": ["default"], "children": ["Anti-discrimination"] },
            { "id": "footer-disability", "component": "Link", "props": { "variant": "default" }, "states": ["default"], "children": ["Disability support"] },
            { "id": "footer-cancellation", "component": "Link", "props": { "variant": "default" }, "states": ["default"], "children": ["Cancellation options"] },
            { "id": "footer-report", "component": "Link", "props": { "variant": "default" }, "states": ["default"], "children": ["Report neighborhood concern"] },
            { "id": "footer-hosting-title", "component": "Text", "props": { "as": "h3", "variant": "title" }, "states": ["default"], "children": ["Hosting"] },
            { "id": "footer-airbnb-home", "component": "Link", "props": { "variant": "default" }, "states": ["default"], "children": ["Airbnb your home"] },
            { "id": "footer-aircover-host", "component": "Link", "props": { "variant": "default" }, "states": ["default"], "children": ["AirCover for Hosts"] },
            { "id": "footer-explore", "component": "Link", "props": { "variant": "default" }, "states": ["default"], "children": ["Explore hosting resources"] },
            { "id": "footer-forum", "component": "Link", "props": { "variant": "default" }, "states": ["default"], "children": ["Visit our community forum"] },
            { "id": "footer-responsible", "component": "Link", "props": { "variant": "default" }, "states": ["default"], "children": ["Resources for responsible hosting"] },
            { "id": "footer-airbnb-title", "component": "Text", "props": { "as": "h3", "variant": "title" }, "states": ["default"], "children": ["Airbnb"] },
            { "id": "footer-2026", "component": "Link", "props": { "variant": "default" }, "states": ["default"], "children": ["© 2026 Airbnb, Inc."] },
            { "id": "footer-privacy", "component": "Link", "props": { "variant": "default" }, "states": ["default"], "children": ["Privacy"] },
            { "id": "footer-terms", "component": "Link", "props": { "variant": "default" }, "states": ["default"], "children": ["Terms"] },
            { "id": "footer-choices", "component": "Link", "props": { "variant": "default" }, "states": ["default"], "children": ["Your Privacy Choices"] },
            { "id": "footer-language", "component": "Text", "props": { "variant": "body" }, "states": ["default"], "children": ["English (US)"] },
            { "id": "footer-currency", "component": "Text", "props": { "variant": "body" }, "states": ["default"], "children": ["₩ KRW"] }
          ]
        }
      ]
    },
    {
      "name": "ListingDetail",
      "path": "/listing",
      "title": "Listing Detail",
      "evidence": "my-docs/specs/plan.md; my-docs/inbox/Detail.png",
      "responsive": "Desktop 1440px source",
      "sections": [
        {
          "id": "main",
          "items": [
            {
              "id": "detail-card",
              "component": "Card",
              "props": { "variant": "default", "location": "Seoul", "price": "$100" },
              "states": ["default"]
            }
          ]
        }
      ]
    }
  ]
}
```

| Topic | Sourced facts and evidence | AI interpretation | Student decision/correction |
|---|---|---|---|
| Minimal plan structure | my-docs/specs/plan.md | Two pages with one component each | Decided |

| Question ID | Decision needed, choices and impact | Student answer | Status |
|---|---|---|---|
| Q-01 | Minimal plan approach | Use minimal plan, implement full design in .tsx files | answered |
