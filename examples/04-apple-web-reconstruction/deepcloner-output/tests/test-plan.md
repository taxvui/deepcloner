# Multi-Device & Strict-Fidelity Verification Plan

1. **Route x Viewport Matrix (`48` checks)**: Render all `12` routes across `1440x900`, `1280x800`, `768x1024`, and `390x844` in headless Chromium via Playwright; assert `scrollWidth <= innerWidth`, zero `console.error`, and zero uncaught `pageerror`.
2. **Strict Fidelity Gate (`strict_fidelity.py`)**: Audit rendered HTML on every route/viewport check to confirm zero `id="locale-switcher"`, zero `data-deepcloner-extra-ui`, and zero invented controls.
3. **i18n Audit (`check_i18n.py`)**: Validate `src/locales/en-US.json` and `src/locales/es-US.json` key parity and `<html lang="en-US" dir="ltr">`.
4. **Interactive Equivalence (`8` user flows)**: Automate flyout curtain, live search, entertainment carousel, lineup filter tabs, persistent shopping bag across reload, footer `es-US` switch, mobile hamburger curtain, and mobile footer accordion.
5. **Visual Diff (`visual_diff.py`)**: Compute pixel RGB similarity and generate `visual-diff.png` + `overlay.png` against live `apple.com` and `support.apple.com` reference captures.
