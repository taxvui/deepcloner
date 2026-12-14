# Apple.com Full-Fidelity UI Reconstruction (`apple-web-reconstruction`)

Generated via **DeepCloner `v2.0.0`** (`sess-e2f2e04d7b4a`) with:
```text
/deepcloner https://www.apple.com/ --mode=full --fidelity=strict --design-mode=faithful --auth=public
```

> **Notice**: This is an independent, local-first frontend reconstruction of the public observable UI of `https://www.apple.com/` using synthesized vector hardware graphics and local browser storage. It makes zero requests to Apple servers and uses no copyrighted photography.

## Quick Start

```powershell
cd examples/04-apple-web-reconstruction
npm install
npm run dev      # http://127.0.0.1:5175
npm run build    # Production bundle
```

## Covered Public Scope (`12` Routes × `4` Viewports = `48` Verified States)
- `/` — **Apple Homepage**: `44px` Desktop / `48px` Compact frosted-glass Global Nav with hover Flyout Curtains, Search curtain, Shopping Bag popover, Mobile Menu curtain; 3 Full-Width `692px` Hero Units (`iPhone`, `Gifts they’ll love.`, `AirPods Pro 3`); 6-Tile 2-Column `580px` Promo Bento Grid (`iPad`, `WATCH SERIES 12`, `MacBook Neo`, `HomeView`, `Upgrade`, `Card`); `Endless entertainment.` 7-slide Apple TV+ Carousel + 5-card Apple Services shelf; Footnotes + 5-Column Apple Directory Footer (11-section mobile accordion + `United States (English) | Español` live `en-US` / `es-US` i18n switch).
- `/store` & `/accessories` — **Apple Store Online**: Apple Upgrade ribbon, Holiday header, 9-category product ribbon, `"The latest."` shelf cards with working Bag add, and Quick Links.
- `/mac`, `/ipad`, `/iphone`, `/watch`, `/apple-vision-pro`, `/airpods`, `/home`, `/entertainment` — **Product Family Pages**: Chapter Nav, Hero showcase, Mac 4-tab filter (`All products | Laptops | Desktops | Displays`), `"Explore the lineup."` comparison cards with finish swatches, spec modal, and `"Buy"` -> Bag persistence.
- `/support` — **Official Apple Support**: 7 product tiles, 3 quick-action cards, and live `"Search for More Topics"` topic filter.

## DeepCloner Standardized Deliverables
- `deepcloner-output/` — Validated against `deepcloner-output-manifest/v2` (`blueprint/`, `design-system/`, `assets/`, `api/`, `tests/`, `qa/`, `manifest.json`)
- `docs/apple-clone/reports/` — `qa-summary.json` and 21 Playwright local screenshots of the reconstructed application
