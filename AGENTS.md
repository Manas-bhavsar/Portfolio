# AGENTS.md — Manas Bhavsar portfolio ("worlds" redesign)

Shared rules for every AI coding agent (Kiro, Antigravity, Claude Code, Cursor).
Read this fully before starting any task. If a task card conflicts with this file, stop and ask.

## What this project is
A personal portfolio that is becoming a multi-"world" site:
- `/`        → Gate: a profile-select screen ("who's watching?" style) that sends visitors to a world
- `/dev`     → Developer world (the existing portfolio, moved here, visually unchanged)
- `/frames`  → Photography world (new): collections of photos and videos hosted on Cloudinary
More worlds may be added later. Adding one must NOT require changing the gate's design: it is driven by `lib/worlds/registry.ts`.

## Stack (do not change without asking)
- Next.js 16 (App Router, Turbopack), React 19, TypeScript (strict)
- CSS Modules + CSS custom properties. **No Tailwind. No new UI libraries.**
- Framer Motion 12, Lenis (dev world only), lucide-react
- Tests: Vitest + Testing Library. E2E (later): Playwright
- Package manager: **npm**. Deploy: Vercel

## Commands (a task is not done until all three pass)
```
npm run lint && npm run build && npm test
```

## Architecture rules
1. Explicit route folders: `app/dev`, `app/frames`. Do NOT use route groups for these (a group's `page.tsx` would collide with the gate at `/`).
2. Root `app/layout.tsx` stays minimal: `<html>`, `<body>`, global reset CSS, `MotionConfig`. No world-specific things there.
3. Each world has its own nested layout that renders a wrapper `<div data-world="<slug>">`. Theme = CSS variables under `[data-world="<slug>"]`.
4. Worlds are isolated: code in `components/dev/**` never imports from `components/frames/**` and vice versa. Shared code lives in `components/shared/**` or `lib/**`.
5. Content lives in `lib/worlds/<slug>/**`, never hard-coded in components.
6. Fonts: `next/font` only. No Google Fonts `@import`. Load fonts in the world layout that uses them.
7. Colors, spacing, durations come from tokens. No new hard-coded hex/rgba in CSS Modules.

## Media rules (Cloudinary)
- Photos and videos are stored on Cloudinary. Content files store **public IDs**, not full URLs.
- Build URLs only through `lib/cloudinary.ts` (`cldImageUrl`, `cldVideoUrl`, `cldVideoPoster`).
- Use `next/image` with the Cloudinary loader from `lib/cloudinary.ts`. Always pass `sizes` and real `width`/`height`.
- Videos: native `<video>`, `preload="none"` or `"metadata"`, poster image required, no autoplay with sound. Muted + loop + playsInline only for silent preview tiles.
- Cloud name comes from `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`. Never commit secrets. Never add API secrets to client code.

## Accessibility rules
- Every animation respects reduced motion (`MotionConfig reducedMotion="user"`; Lenis disabled when reduced motion is on).
- Visible `:focus-visible` styles on all interactive elements. Keyboard operable everywhere.
- Every image/video has meaningful `alt` or label text.

## Responsive and device rules (every UI task)
- **Mobile-first.** Base CSS targets a phone; `min-width` media queries add layout. Breakpoints are fixed constants: 640px, 1024px, 1440px (CSS variables cannot be used in media queries, so use these exact values everywhere).
- **No horizontal scroll** at any width from 320px to 2560px.
- Use `svh`/`dvh` instead of `100vh` for full-height sections and overlays (keep a `100vh` line before it as a fallback).
- Keep content clear of notches and home indicators with `env(safe-area-inset-*)` on fixed/edge elements.
- Hover effects go inside `@media (hover: hover) and (pointer: fine)`. Nothing essential may be hover-only.
- Touch targets are at least 44×44 CSS px.
- Use `clamp()` and the existing spacing tokens for fluid type and spacing.
- Videos: `playsInline`. Do not autoplay many videos on phones; poster only, play on tap.
- Avoid heavy effects on phones (large `filter: blur()` animations, many simultaneous animations). Reduce or disable them at `max-width: 640px` and with reduced motion.
- Every UI task is checked at **360×800, 768×1024 and 1280×800** (see `docs/responsive-checklist.md`) and reported in the report-back.

## Working rules
- Work on branch `feat/worlds`. Never push to `main`.
- One task card at a time. Touch only the files the card lists. Respect its "Don't touch" list.
- Keep diffs small. No drive-by refactors. No dependency changes unless the card says so.
- Keep the existing 21 tests passing; add tests for new logic.
- If something is unclear or the card seems wrong, stop and report instead of guessing.

## Report-back template (paste this to the architect after each task)
```
Task: T##
Changed: <files, one line each>
Commands: lint ✅/❌  build ✅/❌  test ✅/❌   (paste any errors)
Checked at 360 / 768 / 1280 wide: ✅/❌   (no horizontal scroll, nothing cut off)
Deviations from the card: <none | what and why>
Looks off / unsure: <anything>
```
