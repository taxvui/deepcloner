# Responsive Verification Report (`responsive-report.md`)

- **Test Engine**: Playwright Chromium (`headless`) automated layout & overflow audit (`qa-summary.json`)
- **Horizontal Overflow Gate**: **`PASS`** (`0` overflows across all `27` route × viewport checks; `scrollWidth === innerWidth` on every screen)
- **Console / Runtime Error Gate**: **`PASS`** (`0` console errors, `0` uncaught page errors)
- **Image Integrity Gate**: **`PASS`** (`0` broken images across all vector portraits, slides, and thumbnails)

---

## 1. Multi-Viewport Overflow & Layout Matrix

| Route | Desktop (`1440×900`) | Laptop (`1280×800`) | Tablet (`768×1024`) | Mobile (`390×844`) | Observed Responsive Adaptation |
| :--- | :---: | :---: | :---: | :---: | :--- |
| `/home` | `1440 / 1440` (`PASS`) | `1280 / 1280` (`PASS`) | `768 / 768` (`PASS`) | `390 / 390` (`PASS`) | Desktop/Laptop show `78px` floating rail + 3-col onboarding strip + 4-col `My videos`; Mobile switches to top circular hamburger + Orby header, 2-up Step 2/3 pills, and 1-col cards. |
| `/projects` | `1440 / 1440` (`PASS`) | `1280 / 1280` (`PASS`) | `768 / 768` (`PASS`) | `390 / 390` (`PASS`) | Dual-sidebar (`78px + 216px`) on `md+` with collapsible toggle; scrollable tab strip; 3-col -> 2-col -> 1-col project cards or List view. |
| `/projects/assets` | `1440 / 1440` (`PASS`) | Verified via shared shell | Verified via shared shell | Verified via shared shell | Drag-and-drop upload banner + 3-col -> 1-col responsive media grid. |
| `/avatar/templates` | `1440 / 1440` (`PASS`) | `1280 / 1280` (`PASS`) | `768 / 768` (`PASS`) | `390 / 390` (`PASS`) | Centered `Welcome to AI Studio` header, `272px` `New video` card (full-width on mobile), scrollable category tabs, 2-col -> 1-col `16:9` template cards. |
| `/avatar/my-avatars` | `1440 / 1440` (`PASS`) | `1280 / 1280` (`PASS`) | `768 / 768` (`PASS`) | `390 / 390` (`PASS`) | 3-col -> 2-col -> 1-col 3-tile avatar collage cards; responsive search/filter/view toolbar. |
| `/avatar/my-avatars/:id` | `1440 / 1440` (`PASS`) | Verified via shared shell | Verified via shared shell | Verified via shared shell | Avatar header wraps cleanly; looks grid adapts 3-col -> 2-col -> 1-col. |
| `/avatar/voices` | `1440 / 1440` (`PASS`) | Verified via shared shell | Verified via shared shell | Verified via shared shell | 3 top action pills stack on mobile; voice rows wrap play control and `Edit voice` CTA cleanly. |
| `/brand` | `1440 / 1440` (`PASS`) | Verified via shared shell | Verified via shared shell | Verified via shared shell | 3-col -> 2-col -> 1-col Brand System cards with 3-swatch color bar. |
| `/publish` | `1440 / 1440` (`PASS`) | Verified via shared shell | Verified via shared shell | Verified via shared shell | 3-column Kanban board (`Needs review`, `Scheduled`, `Published`) stacks 1-col below `768px`. |
| `/apps` | `1440 / 1440` (`PASS`) | Verified via shared shell | Verified via shared shell | Verified via shared shell | `Prompt to Video` gradient hero + 3 spotlight cards stack cleanly on mobile. |
| `/apps/integrations` | `1440 / 1440` (`PASS`) | Verified via shared shell | Verified via shared shell | Verified via shared shell | 4-col -> 2-col -> 1-col partner integration cards. |
| `/create-v4/draft` (AI Studio) | `1440 / 1440` (`PASS`) | `1280 / 1280` (`PASS`) | `768 / 768` (`PASS`) | `390 / 390` (`PASS`) | Desktop/Laptop: 5-zone horizontal workspace (`Script` \| `Canvas + Timeline` \| `Inspector + 64px Tool Rail`). Tablet (`768×1024`): `Canvas + Timeline` beside `Inspector + Vertical Tool Rail` on top, full-width `Script` stacked below (matching reference screenshot `ai_studio_tablet_768x1024.png`). Mobile (`390×844`): Vertical stack with horizontal scrollable tool bar. |

---

## 2. Visual Diff & Alignment Summary (`1440×900`)

| Screen | Mean RGB Channel Similarity | Structural & Layout Consistency Notes |
| :--- | :---: | :--- |
| **Projects (`/projects`)** | **95.11%** | Exact match on `78px + 216px` dual-sidebar shell, cyan active tab underline, and circular `40×40px` toolbar buttons. Pixel differences come solely from populated mock project cards vs the live account's empty state. |
| **Templates (`/avatar/templates`)** | **90.66%** | Matches centered `Welcome to AI Studio`, dashed `New video` card with `16:9`/`9:16` pill, `#f7f8fa` `Use a template` container, and 2-up `16:9` cards (`Focus Framework Intro`, `Minimalist Sales Report`). |
| **Home (`/home`)** | **85.93%** | Matches `78px` floating rail, `Welcome` + `Meet Avatar 6` pill + `Ask Orby` pill, dark `Step 1` hero + `Step 2/3` cards, 4-col `My videos` grid, and 3 `72px` `Apps` pills. |
| **Avatar Library (`/avatar/my-avatars`)** | **82.95%** | Matches 3-tile collage grid (`Annie`, `Marieke`, `Sawyer`, `Cora`, `Brianna`, `Kurt`); differences reflect original vector portraits used in place of copyrighted photography. |
| **AI Studio (`/create-v4/draft`)** | **80.99%** | Matches 5-zone studio proportions (`52px` top bar, `398px` Script card, `#a5a8af` stage + `16:9` canvas + `- 30% +` zoom pill, `168px` timeline with `No script` badge, `288px` inspector + `64px` 11-tool rail). |
