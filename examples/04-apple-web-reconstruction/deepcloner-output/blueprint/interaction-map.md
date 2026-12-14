# Observed & Verified Interaction Map (`8/8` Verified)

1. `global_nav_store_flyout`: Hovering or clicking top-level nav links opens multi-column `#fafafc` flyout curtain with blurred page scrim (`Escape` and outside click dismiss).
2. `global_nav_live_search`: Clicking Search opens live Search curtain (`Search apple.com`) with Quick Links and real-time filtering across routes and products.
3. `shopping_bag_persisted_reload`: Clicking `Buy` / `Add to Bag` adds products to `localStorage`-backed Shopping Bag (`apple_clone_bag_v1`), updating nav badge count and bag popover totals across reloads.
4. `entertainment_carousel_switch`: Clicking tablist dots or side peek slides transitions the active Apple TV+ showcase slide; Play/Pause toggles auto-advance.
5. `mac_lineup_tab_filter`: Clicking lineup segment pills (`Laptops`, `Desktops`, `Displays`) filters hardware comparison cards on `/mac` and other product family pages.
6. `i18n_footer_locale_switch`: Clicking the observed `Español` / `United States (English)` link in the Apple Footer switches copy between `en-US` and `es-US` and updates `<html lang="...">` with zero invented header dropdowns.
7. `mobile_hamburger_curtain`: At `<= 833px`, tapping the 2-line hamburger toggle opens the full-screen navigation curtain and sub-drilldowns.
8. `mobile_footer_accordion`: At `<= 833px`, tapping any of the 11 Apple Directory section headers toggles `aria-expanded` and reveals its links.
