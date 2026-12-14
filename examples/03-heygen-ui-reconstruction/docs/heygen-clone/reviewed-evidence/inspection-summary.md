# Phase 1 — Deep Website Inspection Summary (`https://app.heygen.com/`)

- **DeepCloner Session ID**: `sess-87664a402f73`
- **Inspection Method**: Authorized authenticated browser inspection (`https://app.heygen.com/`) + DeepCloner `v2.0.0` evidence & completeness validation (`completenessStatus = PASS`).
- **PII & Security Hygiene**: Zero credentials, cookies, tokens, or API keys persisted. Personal user name on `/home` screenshots redacted; `/developers/api` skipped intentionally (`UNKNOWN`) to prevent API-key exposure.

## 1. Inspected Viewports (All 4 Required)
1. **Desktop**: `1440 × 900`
2. **Laptop**: `1280 × 800`
3. **Tablet**: `768 × 1024`
4. **Mobile**: `390 × 844`

## 2. Observed Route & Module Coverage

| Area | Observed Route | Status | Evidence Summary |
| :--- | :--- | :--- | :--- |
| **Main Dashboard / Home** | `/home` | `VERIFIED` | Floating `78px` primary rail, ambient pastel mesh background, `"Welcome"` header + `"Meet Avatar 6"` pill + `"Ask Orby"` pill, 3-step onboarding strip, 4-column `My videos` grid, 3 pill `Apps` cards (`Prompt to video`, `PPT/PDF to video`, `Translate a video`). |
| **Left Sidebar Navigation** | Global `<nav>` | `VERIFIED` | Floating rounded-2xl rail (`78px` wide, `8.8px` inset): `Home`, `Avatar`, `Brand`, `Publishing`, `Apps`, divider, `Projects`, bottom `</>`, `Plans & Pricing` cyan-ring diamond, circular user initial menu. Secondary collapsible `~216px` sub-drawer on `Avatar`, `Brand`, `Apps`, `Projects`. |
| **Projects** | `/projects` | `VERIFIED` (`EMPTY_STATE`) | Dual-sidebar shell, `Projects` title, tabs (`My Projects`, `Avatar Video`, `Agent`, `Translations`, `Apps`, `Assets`), right circular icon buttons (`Search`, `Filter`, `View` [Date/Grid/List], `Sort`), folder sidebar (`My Projects`, `New Folder`, `Trash`). Context menu actions on populated project cards marked `INFERRED` (`Rename`, `Duplicate`, `Delete`) because live account had 0 videos. |
| **Uploads / Assets** | `/projects/assets` | `VERIFIED` | Under `Projects > Assets` tab; adds `Upload` pill CTA alongside `Search`, `Filter`, `View`, `Sort` and 3-column asset card grid. |
| **Templates** | `/avatar/templates` (`/templates` redirects here) | `VERIFIED` | `"Welcome to AI Studio"` header, `Get started` dashed `New video` card with `16:9` / `9:16` switch, `Use a template` container with search + aspect toggle, 11 category tabs (`My Templates`, `Recommended`, `Training`, `Corporate`, `Marketing`, `Sales`, `Tutorials & Explainers`, `Real Estate`, `Finance`, `Learning & Development`, `Explainer Video`), `16:9` template cards, and `1296×652px` **Template Preview Modal** with multi-scene carousel + `"Create from Template"` CTA. |
| **Avatar Library** | `/avatar/my-avatars` & `?tab=public` & `/:id` | `VERIFIED` | `My Avatars` & `Public Avatars` tabs, `+ New Avatar` dark pill CTA, search + `Filters` + `Grid/List` toggle, category pills (`All`, `Professional`, `Lifestyle`, `UGC`, `Community`, `Favorites`), multi-photo collage avatar cards (`Annie`, `Marieke`, `Sawyer`, `Cora`, `Brianna`, `Kurt`), Avatar Detail page (`29 looks` grid, voices drawer, video look preview modal). |
| **AI Voice** | `/avatar/voices` | `VERIFIED` | 3 top action pill cards (`Create your HeyGen voice`, `Design a voice`, `Import from 3rd party`), `My voices` / `Public voices` tabs, search, `All languages` & `All genders` dropdowns, `0 Filters` popover (`Use cases`, `Voice age`), playable voice list rows with `Edit voice` pill & `...` menu. |
| **Brand Hub** | `/brand` | `VERIFIED` | Secondary `Brand` sidebar (`Brand Systems`, `Brand Glossary`, `Demo HeyGen Brand Kit`), `+ Add new` dashed card, and `Demo HeyGen Brand Kit` card with color swatch strip (`#000000`, `#f7f8fa`, `#00c4ff`). |
| **Publishing** | `/publish` | `VERIFIED` | `Posts` / `Social accounts (0)` tabs, status pills (`Needs review`, `Scheduled`, `Published`, `All`), `View Calendar`, `+ Add videos`, 3-column Kanban board. |
| **Apps & Integrations** | `/apps` & `/apps/integrations` | `VERIFIED` | `App Library` with `Prompt to Video` hero, category segmented control, spotlight cards, and `Integrations` 4-column partner grid (`ChatGPT App`, `n8n`, `Autohive`, `Slack`, `HubSpot`, `Vimeo`, `Adobe Express`, `Canva`, `Zapier`, `Make`, etc.) with `NEW` green pills. |
| **AI Studio (Video Editor)** | `/create-v4/draft?vt=l&panel=scene` | `VERIFIED` | 5-zone studio workspace: (1) `52px` top toolbar (`Apps` toggle, hamburger menu, editable title, `9:16`/`16:9` toggle, undo/redo, `?`, `Generate`, `Ask Orby`), (2) `399px` left `Script` card (`Add pause`, glossary, scene blocks with avatar chip + script editor + `Upload audio` / `Script Writer`, `+ Add scene` footer), (3) center stage (`#a3a6ad` backdrop on avatar view / `#f3f4f6` on tool panels, `16:9` or `9:16` canvas, `- 30% +` zoom pill), (4) `168px` bottom timeline (`Play`, `00:00 / 00:00`, `1x`, `Mute`, collapsible chevron, scene thumbnail cards + `+`), (5) `288px` right inspector (`Avatar & Voice`, `Brand`, `AI Tools`, `Media`, `Elements`, `Music`, `Captions` [75 styles], `Templates`, `Layers`) + `64px` far-right 11-icon tool rail. |
| **User Settings** | `/home?nav=General` | `VERIFIED` (Redacted) | 2-column modal (`Profile Settings` & `Workspace Settings`) opened from bottom-left account popover. |
| **Developers / API** | `/developers/api` | `UNKNOWN` | Not opened to preserve user API-key confidentiality. |

## 3. Asset Reuse Policy
- Proprietary HeyGen user photos, avatar video streams, and third-party trademark logos are **not** hotlinked or copied illegally.
- Reconstructed app uses original SVG vector artwork, custom geometric illustrations, and synthesized clean placeholder portraits/thumbnails styled to match observed aspect ratios and card compositions.
