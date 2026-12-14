# Page Structure & Semantic Landmarks

1. **Global Navigation (`<header>` + `<nav aria-label="Global">`)**:
   - Desktop (`>= 834px`): `44px` height, `max-w-[1024px]`, 14 items (Apple logo, 11 section links, Search trigger, Shopping Bag trigger), frosted glass `rgba(250, 250, 252, 0.8)` + `backdrop-filter: saturate(180%) blur(20px)`.
   - Compact (`<= 833px`): `48px` height with Apple logo, Search, Shopping Bag, and 2-line hamburger curtain button.
2. **Homepage Main (`<main>`)**:
   - **Hero Stack** (`12px` vertical gap):
     1. `iPhone` (`Meet the latest iPhone lineup.`, `#f5f5f7`, `Learn more` + `Shop iPhone` pills)
     2. `Gifts they'll love.` (`Shop early for Mother's Day.`, Apple gift-bag bow emblem, `Shop` CTA)
     3. `AirPods Pro 3` (`Now with Live Translation and heart rate sensing in workouts.`, `Learn more` + `Buy`)
   - **2x3 Promo Bento Grid** (`12px` gutters, `580px` desktop / `490px` tablet, 1-column `<= 734px`):
     1. `iPad` (light `#f5f5f7`)
     2. `WATCH SERIES 12` (dark `#000000`, centered Watch artwork + bottom subhead/CTAs)
     3. `MacBook Neo` (`Amazing Mac. Surprising price.`, light `#f5f5f7`)
     4. `HomeView` (`Command for your home.`, light `#f5f5f7`)
     5. `Upgrade` (`Upgrade to iPhone 17 Pro with a low monthly payment.`, light `#f5f5f7`)
     6. `Card` (`Get up to 3% Daily Cash back with every purchase.`, light `#f5f5f7`)
   - **Entertainment Gallery**:
     - 7-slide Apple TV+ carousel with prev/next peek slides, tablist dots (`role="tablist"`), and Play/Pause button.
     - 5-card Services horizontal shelf (`Fitness+`, `Music`, `Arcade`, `Fitness+ Pilates`, `Music Country`).
3. **Global Footer (`<footer aria-label="Apple Footer">`)**:
   - Footnotes (`12px`, `#6e6e73`), 5-column Desktop Apple Directory / 11-section Mobile Accordion (`aria-expanded`), retail shop line, legal links, and observed `United States (English) | Español` locale toggle.
