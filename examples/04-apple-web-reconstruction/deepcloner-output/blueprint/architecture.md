# Reconstructed Frontend Architecture

- **Framework**: React 18 + TypeScript + Vite 6 + Tailwind CSS 3 + React Router v7 (`react-router-dom@^7.18.7`)
- **Design Tokens**: `src/styles/apple.css` (`--r-globalnav-*`, `--sk-fill-*`, `--sk-glyph-*`) + `tailwind.config.js` (`promomd`, `navmd`, `herolarge`)
- **Localization (`--fidelity=strict`)**: `src/i18n/I18nProvider.tsx` + `src/locales/en-US.json` & `src/locales/es-US.json`
- **State Management**: `src/store/BagContext.tsx` (`localStorage` persistence)
- **Custom Vector Artwork**: `src/components/ProductArtwork.tsx` (100% license-safe inline SVG illustrations + `<AppleLogoSvg />` cross-platform mark)
- **Layout & Shared Components**: `GlobalNav.tsx`, `EntertainmentGallery.tsx`, `AppleFooter.tsx`
- **Route Pages**: `HomePage.tsx`, `StorePage.tsx`, `ProductFamilyPage.tsx`, `SupportPage.tsx`
