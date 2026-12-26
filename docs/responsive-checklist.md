# Responsive checklist (use for every UI task and every review)

## Widths to check (browser dev tools device toolbar, or real devices)
| Device class | Size |
|---|---|
| Small Android | 360×800 |
| iPhone | 390×844 |
| Phone landscape | 844×390 |
| Tablet portrait / landscape | 768×1024 / 1024×768 |
| Laptop | 1280×800, 1440×900 |
| Large monitor | 1920×1080 |
Minimum for every task: **360, 768, 1280**.

## Checks
- [ ] No horizontal scrollbar or sideways drag (also try 320px).
- [ ] No text cut off, overlapping, or too small to read; headings scale with `clamp()`.
- [ ] Grids collapse sensibly (e.g. 3 → 2 → 1 columns); images keep their aspect ratio.
- [ ] Full-height sections and overlays fill the screen on mobile browsers (address bar showing or hidden) — `svh`/`dvh`, not `100vh` alone.
- [ ] Fixed bars and overlays clear the notch / home indicator (`env(safe-area-inset-*)`).
- [ ] Every button/link is easy to tap (≥44×44px) and has spacing from its neighbours.
- [ ] Nothing important appears only on hover; hover effects only on hover-capable devices.
- [ ] Works with touch (tap, swipe, scroll) and with keyboard (Tab, Enter, arrows, Esc).
- [ ] Rotating the phone doesn't break layout or leave overlays/viewer in a bad state.
- [ ] Animations are smooth on a phone; heavy effects reduced; reduced-motion respected.
- [ ] Images load at an appropriate size (Network tab: no multi-MB images on a phone-sized viewport).
- [ ] Videos play inline, have a poster, and don't autoplay with sound.

## What to send back for review
Screenshots at 390 wide and 1280 wide for each new or changed screen, plus anything that looked off.
