# Responsive Breakpoint Specification

Extracted directly from `globalheader.css` and `main.built.css`:

| Breakpoint | Rule | Observed Layout Adaptation |
| --- | --- | --- |
| `>= 1069px` (`herolarge`) | Desktop / Laptop (`1440x900`, `1280x800`) | Hero headlines `56px` (`-0.28px` tracking), `692px` hero height, `580px` 2-col promo tiles, `44px` full horizontal Global Nav |
| `834px - 1068px` (`navmd`) | Large Tablet | `44px` horizontal Global Nav maintained; hero headlines scale to `44px`, promo tiles `490px` |
| `735px - 833px` (`promomd`) | Tablet (`768x1024`) | Global Nav switches to `48px` compact bar + hamburger curtain; Footer switches to 11-row accordion; Promo Bento remains 2-column (`490px`) |
| `<= 734px` | Mobile (`390x844`) | Promo Bento collapses to 1-column stack (`500px`); Hero headlines scale to `32px` (`1.125` line-height); hardware SVG artwork scales fluidly within `100vw` with zero horizontal overflow |
