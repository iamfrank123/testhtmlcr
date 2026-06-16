# Chord Runner — Mobile menu crash test

Self-contained test (no Flask server) to verify the Main Menu Demo
freeze/crash on mobile and confirm the fix.

- **`crash-test.html`** — the original heavy menu: a high-DPR animated
  canvas behind a full-screen `backdrop-filter: blur(40px)`, plus 7
  grayscale-filtered cards and ~8 infinite animations. Reproduces the
  Android/iOS freeze + crash.
- **`fixed-test.html`** — identical base design with the fix applied
  (opaque overlay, canvas frozen while the menu is open, no blur /
  GPU filters / costly animations on mobile).
- **`index.html`** — landing page linking both, with an on-screen FPS meter.

`.nojekyll` is required so GitHub Pages serves the `_*.js` / `_*.css`
files (Jekyll otherwise ignores names starting with `_`).

## How to test
Open the GitHub Pages URL on your phone, tap 🔴 then 🟢, and compare the
FPS counter. 🔴 should lag/crash; 🟢 should stay smooth.
