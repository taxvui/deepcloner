# HeyGen Web App — Frontend UI Reconstruction (`heygen-ui-reconstruction`)

An independent, local-first frontend reconstruction of the authorized, observable UI of `https://app.heygen.com/`, analyzed and verified with **DeepCloner `v2.0.0`**.

> **Important Notice**: This project is a **standalone frontend UI reconstruction** running entirely on local mock data and browser `localStorage`. It does **not** connect to private HeyGen APIs, store real credentials, or perform cloud AI video synthesis.

---

## Tech Stack
- **Framework**: React 18 + TypeScript + Vite 6
- **Styling**: Tailwind CSS 3 + extracted HeyGen CSS variables (`src/styles/tokens.css`)
- **Routing**: React Router v6
- **State & Persistence**: Zustand v5 (`persist` middleware backed by `localStorage`)
- **Icons & Visuals**: Lucide React + custom vector SVG illustrations (`src/data/visualAssets.ts`)

---

## Quick Start

```powershell
cd C:\Users\Administrator\.gemini\antigravity\scratch\heygen-ui-reconstruction

# 1. Install dependencies
npm install

# 2. Start local development server (http://127.0.0.1:5173)
npm run dev

# 3. Type-check & build production bundle
npm run typecheck
npm run build
```

---

## Key Routes & Modules
- `/home` — **Main Dashboard**: Floating `78px` primary rail, `Meet Avatar 6` banner, 3-step onboarding hero, `My videos` 4-card grid, `Apps` quick pills, and `Recommended templates`.
- `/projects` — **Projects**: Collapsible `216px` sub-sidebar with custom folders, `Grid` / `List` toggle, search, status filter, sort, `...` context menu (`Open in Studio`, `Rename`, `Duplicate`, `Delete`), and Empty State.
- `/projects/assets` (`/uploads`) — **Uploads / Assets**: Drag-and-drop + file picker media upload with instant local preview.
- `/avatar/templates` (`/templates`) — **Templates Gallery**: `New video` (`16:9` / `9:16`) launcher, category tabs, search, and multi-scene **Template Preview Modal** (`Create from Template`).
- `/avatar/my-avatars` (`/avatars`) & `/avatar/my-avatars/:avatarId` — **Avatar Library & Detail**: 3-tile collage cards, favorites, gender/category filters, looks gallery, look preview modal, and voices preview.
- `/avatar/voices` (`/voices`) — **AI Voice Library**: Web Audio / SpeechSynthesis voice preview, language/gender/age filters, and custom mock voice creator.
- `/brand` — **Brand Hub**: Brand Systems gallery and custom color kit creator.
- `/apps`, `/apps/integrations` (`/integrations`), `/publish` — **App Library, Partner Integrations & Publishing Board**.
- `/create-v4/draft` (`/studio`) — **AI Studio Video Editor**: Full 5-zone responsive editor (`Top Bar`, `Script Editor` with `Script Writer` & `Pause` tags, live `16:9`/`9:16` `Video Canvas`, collapsible multi-scene `Timeline`, and 11-tool `Right Inspector` covering `Avatar & Voice`, `Elements`, `Captions`, `Media`, `Brand`, `Templates`, and `Layers`, plus honest mock render progress).

---

## DeepCloner Deliverables (`docs/heygen-clone/`)
- **Phase 1 Evidence**: `docs/heygen-clone/evidence/` (39 PII-redacted multi-viewport reference screenshots, `heygen-reviewed-capture.json`, `evidence-map.json`, `inspection-summary.md`)
- **Phase 2 Design System**: `docs/heygen-clone/design-system/` (`colors.json`, `typography.json`, `spacing.json`, `components.json`, `layout.json`, `design-system.md`)
- **Phase 7 & 8 QA Reports**: `docs/heygen-clone/reports/` (`visual-diff.png`, `overlay.png`, `responsive-report.md`, `missing-components.md`, `implementation-report.md`, `qa-summary.json`)
- **Progress Checklist**: `docs/heygen-clone/PROGRESS.md`
