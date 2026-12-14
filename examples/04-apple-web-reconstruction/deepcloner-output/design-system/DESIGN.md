# DESIGN.md — Apple

- **Mode**: Mode A — Faithful Reconstruction (original site tokens only; unknowns marked `UNKNOWN`)
- **Evidence IDs**: `ev-a0b9774710bb, ev-b24909112bd4, ev-e71a222100d0, ev-7e50eba92971, ev-fc14b2b34b88, ev-8c2bb4ce5517, ev-3f0ac8ed05f6, ev-86df1a7c0fd4, ev-b2d616f04f5f, ev-2393e319dfe9, ev-bc4ccb068872`

## Colors
```json
{
  "light": {
    "background": "#ffffff",
    "surface": "#f5f5f7",
    "text": "#1d1d1f",
    "primaryAccent": "UNKNOWN",
    "paletteObserved": [
      "#ffffff",
      "#f5f5f7",
      "#fafafc",
      "#0071e3"
    ],
    "textPaletteObserved": [
      "#1d1d1f",
      "#ffffff",
      "#6e6e73"
    ]
  }
}
```

## Typography
```json
{
  "primaryFontFamily": "\"SF Pro Display\", \"SF Pro Text\", -apple-system, BlinkMacSystemFont, sans-serif",
  "familiesObserved": [
    "\"SF Pro Display\", \"SF Pro Text\", -apple-system, BlinkMacSystemFont, sans-serif"
  ],
  "scale": {
    "h1": "UNKNOWN",
    "h2": "UNKNOWN",
    "body": "17px",
    "button": "UNKNOWN"
  }
}
```

## Layout & Spacing
```json
{
  "observedValues": [
    "12px"
  ]
}
```

## Elevation, Borders & Shapes
```json
{
  "radiiObserved": [
    "980px"
  ],
  "bordersObserved": [],
  "shadowsObserved": []
}
```

## Responsive & Themes
- **Themes**: `light`
- **Breakpoints (px)**: `[734, 833, 834, 1068]`

## Do's and Don'ts
- **Do**: Reproduce observed colors, spacing, radii, and fonts verbatim using linked `evidenceIds`.
- **Don't**: Apply external design presets or invent values for any field marked `UNKNOWN`.
