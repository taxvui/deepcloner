# Accessibility & Semantics Report

- **Document Attributes**: `<html lang="en-US" dir="ltr">`, dynamically updated to `lang="es-US"` when `Español` is toggled in the footer.
- **Missing Image `alt` Count**: `0`
- **Unlabeled `<button>` Count**: `0`
- **Landmarks & ARIA**:
  - `<nav aria-label="Global">`, `<nav aria-label="Product categories">`, `<footer aria-label="Apple Footer">`
  - Carousel tablist (`role="tablist"`, `role="tab"`, `aria-selected`) + Play/Pause button `aria-label`
  - Mobile directory accordions (`aria-expanded`) and flyout `Escape` key dismissal.
