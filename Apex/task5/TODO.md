# Task 5 — Final Project & Optimization

## Plan (to be completed)
- Inspect current `task5/` files (index.html, styles.css, script.js)
- Create a performance + responsiveness upgrade plan (lazy-load images, reduce requests, responsive layout, accessibility)
- Implement improvements
  - Beautiful UI polish
  - CSS cleanup + fix any syntax errors
  - JS performance improvements (debounce, DOM batching, caching)
  - Cross-browser compatibility checks
- Test
  - Chrome / Firefox / Safari sanity checks
  - Mobile responsive check (viewport, touch targets)
- Update this TODO.md to mark completed steps

## Progress
- [x] Recreated `task5/index.html` (was empty) to build a complete PulseMart storefront.
- [x] Added performance-focused implementation (debounced search, delegated events, DOM batching).
- [x] Added lazy-loading for product images via `IntersectionObserver` (with fallback).
- [x] Ensured responsive layout defaults via CSS grid + simple media queries.
- [x] Updated cart drawer with accessible roles/attributes and minimal re-rendering.
- [x] Add more products + thumbnails (images) to the storefront.
- [ ] Verify visual rendering + no console errors in Chrome.
- [ ] Verify in Firefox.
- [ ] Verify in Safari (mobile + desktop if possible).
- [ ] Run quick responsiveness checks (320px width, touch target size, nav/menu behavior).
- [ ] Optionally move inline JS to a separate `script.js` only if required by your course rules.


