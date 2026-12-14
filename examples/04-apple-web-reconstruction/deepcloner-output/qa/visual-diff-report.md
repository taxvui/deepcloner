# Visual Regression & Bounded Repair Report

| Screen / State | Pixel RGB Similarity |
| --- | --- |
| Homepage Hero 1 (1440x900) | `85.23%` |
| Store Flyout Curtain (1440x900) | `94.7%` |
| Apple Store Online (1440x900) | `88.53%` |
| Mac Family (1440x900) | `94.35%` |
| iPhone Family (1440x900) | `90.03%` |
| Apple Support (1440x900) | `96.24%` |
| Homepage Mobile (390x844) | `77.05%` |

## Artifacts
- Homepage Side-by-Side & Heatmap Diff: `docs/apple-clone/reports/visual-diff.png`
- 50/50 Blend Overlay: `docs/apple-clone/reports/overlay.png`

## Bounded Repairs Completed
1. Replaced macOS-only private-use glyph `\uF8FF` with inline `<AppleLogoSvg />` so `tv`, `Fitness+`, `Music`, and `Arcade` badges render crisp Apple marks on Windows/Linux/macOS alike.
2. Cropped `IphoneHeroArt` SVG `viewBox` and added responsive `max-w-[540px]` scaling so mobile `390x844` hero phones stay centered without edge clipping.
3. Added dedicated `ChapterDeviceIcon` vector glyphs across product family chapter bars and enriched `/store` + `/iphone` hero hardware lockups.
