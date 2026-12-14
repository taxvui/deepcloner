# HeyGen Web App — Extracted Design System (`design-system.md`)

> **Source of Truth**: Live CSS custom properties (`:root`), `@font-face` rules, and `boundingBox()` geometry measured on `https://app.heygen.com` and `https://auth.heygen.com` across `1440×900`, `1280×800`, `768×1024`, and `390×844` (DeepCloner Evidence ID `ev-07d03fe268b0`). Values inferred visually from screenshots where `getComputedStyle` was sandboxed are explicitly marked **`ESTIMATED`**.

---

## 1. Visual Identity & Surface Philosophy
HeyGen's 2026 web interface uses a **light, airy, floating-island shell** rather than edge-to-edge dark chrome:
- **Canvas vs Floating Surfaces**: The outer viewport uses `--fillBackground` (`#f7f8fa`, with a subtle pastel cyan/mint/lavender radial aura on `/home`), while navigation rails, secondary drawers, and AI Studio panels float as crisp `#ffffff` (`--fillGeneral`) cards with `16px` rounded corners and `8px` outer breathing room.
- **Signature Accent (`--brand: #00c4ff`)**: Electric HeyGen Cyan highlights active tab underlines (`2.5px`), active navigation tiles, focus rings, and selected segmented controls (`--UXPrimarySelect: #e3f4fa`), balanced against high-contrast deep slate (`--textTitle: #232833`) pill CTAs.

---

## 2. Color Tokens (`VERIFIED`)
| Role | Token | Hex / Value | Usage |
| :--- | :--- | :--- | :--- |
| Brand Primary | `--brand` | `#00c4ff` | Active tab underlines, brand highlights, primary accents |
| Brand Accessible | `--brandAccessible` | `#00a7d9` | Accessible cyan icons/borders |
| Primary Dark CTA | `--textTitle` | `#232833` | Dark pill buttons (`+ New Avatar`, `Try it`, `Create from Template`) |
| App Background | `--fillBackground` | `#f7f8fa` | Outer workspace canvas & subtle input/card fills |
| Card / Panel Surface | `--fillGeneral` | `#ffffff` | Sidebars, cards, modals, AI Studio panels |
| Active Nav Pill | `--UXPrimarySelect` | `#e3f4fa` | Active secondary drawer item (`My Projects`, `Avatars`, `Voices`, `Integrations`) |
| Primary Text | `--textTitle` | `#232833` | Headings, active labels, card titles |
| Body Text | `--textBody` | `#4e5666` | Standard UI copy, inactive tabs |
| Support Text | `--textSupport` | `#687080` | Subtitles, metadata, placeholders |
| Disabled Text | `--textDisable` | `#bcc1cc` | Disabled controls |
| Default Border | `--line` / `--lineSolid` | `#e2e3e6` / `#eaecee` | Card outlines, pill borders, dividers |
| Semantic Badges | `--More-green` / `--More-gold` / `--More-red` | `#00bf8f` / `#ffaa00` / `#e54945` | `NEW` pills, premium diamond icons, notification badges |

---

## 3. Typography (`VERIFIED` + Local Open Fallback)
- **Observed Display Font**: `"ABC Solar Display"` (`700` bold for `28px` page headers like `Projects`, `Welcome to AI Studio`, `Brand Systems`, `App Library`).
  - *Local Reconstruction Fallback (`ESTIMATED`)*: `"Plus Jakarta Sans", "Inter", system-ui, sans-serif` (tight `-0.02em` tracking).
- **Observed UI Font**: `"SF Pro Display"` / `"TT Norms Pro"` (`14px` body, `12px` captions, `11px` rail icon labels).
  - *Local Reconstruction Fallback*: `"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`.

---

## 4. Shell & AI Studio Geometry (`VERIFIED` at `1440×900`)
- **Primary Left Rail**: `78px` wide × `882px` tall (`8.8px` inset), `border-radius: 16px`, `--box-shadow-elevated`. Houses `Home`, `Avatar`, `Brand`, `Publishing`, `Apps`, divider, `Projects`, and bottom controls (`</>`, `Plans & Pricing` cyan-ring diamond, circular user initial button).
- **Secondary Sub-Drawer**: `216px` wide, joined cleanly inside a `294px` rounded-2xl floating white container on routes with sub-navigation (`Projects`, `Avatar`, `Brand`, `Apps`), collapsible via a `32×32px` panel-toggle icon button.
- **Floating Assistant**: `Ask Orby` pill (`132×40px`, `border-radius: 9999px`) pinned top-right (`top: 24px, right: 24px`) with red notification badge.
- **AI Studio 5-Zone Workspace (`/create-v4/draft`)**:
  1. **Top Bar**: `1440 × 52px` (`Apps` pill, menu `≡`, editable video title, `9:16` / `16:9` aspect ratio switch, undo/redo, `?`, `Generate` pill, Orby icon).
  2. **Left Script Panel**: `399 × 832px` (`Script` header, `Add pause`, glossary, scene blocks with avatar chip + script editor + `Upload audio` / `Script Writer`, bottom `+ Add scene` pill + mic button).
  3. **Center Stage**: `653 × 656px` neutral canvas backdrop (`16:9` or `9:16` live stage + floating `- 30% +` zoom pill).
  4. **Bottom Timeline**: `653 × 168px` (`Play`, `00:00 / 00:00`, `1x`, volume, collapse chevron, horizontal scene thumbnail track + `+` card).
  5. **Right Inspector (`288 × 832px`) + Tool Rail (`64 × 832px`)**: 11 vertical tools (`Avatar`, `Brand`, `AI Tools`, `Media`, `Elements`, `Music`, `Captions`, `Screen Recorder`, `Templates`, `Layers`, `Interactivity`).

---

## 5. Responsive Breakpoints (`VERIFIED`)
- **Desktop (`1440×900`) & Laptop (`1280×800`)**: Full floating left rail + secondary drawer; 4-column card grids on Home/Avatars/Integrations; 5-zone horizontal AI Studio.
- **Tablet (`768×1024`)**: Primary left rail persists; secondary sub-drawer collapses/toggles; grids adapt to 2 columns; AI Studio stacks `Script` below `Canvas + Timeline + Inspector`.
- **Mobile (`390×844`)**: Left rail hides behind a top-left `40×40px` circular hamburger menu button; cards stack 1-column full-width (`358px`); AI Studio switches to mobile stacked panels/tabs with zero horizontal overflow.
