# Tasks — worlds redesign
(Detailed cards for T00–T05b are in `docs/task-cards.md`. Cards for later tasks are written one batch at a time after review.)
**Every UI task also meets the responsive rules in `AGENTS.md` and `docs/responsive-checklist.md` (checked at 360 / 768 / 1280 wide).**

## Phase 0 — safety net
- [ ] T00 Create `feat/worlds`; confirm Vercel preview deploys
- [ ] T01 Track `.kiro/steering` and `.kiro/specs` in git; add `AGENTS.md`
- [ ] T02 Baseline fixes: Skills.module.css variables, dead exports, real ESLint

## Phase 1 — restructure (no visual change)
- [ ] T03 Move current site to `app/dev`, components to `components/dev`, data to `lib/worlds/dev/config.ts`; temporary redirect `/` → `/dev`
- [ ] T04 Scope cursor + smooth scroll + `cursor:none` to dev world; fonts to `next/font`
- [ ] T05 Worlds registry and types
- [ ] T05b Responsive foundations + dev-world mobile audit (viewport, svh/dvh, safe areas, hover gating, tap targets, overflow fixes)

## Phase 2 — gate
- [ ] T06 WorldGate + WorldCard from registry (keyboard, real text, mobile 2-col layout, tap to select)
- [ ] T07 Remember last world; "continue" highlight
- [ ] T08 Selection transition + `MotionConfig reducedMotion="user"`
- [ ] T09 Gate tests

## Phase 3 — photography world
- [ ] T10 Media data model + `content.ts` accessors + sample data
- [ ] T11 `lib/cloudinary.ts` helpers + loader + env var + unit tests
- [ ] T12 Frames layout, theme tokens, fonts, link-based nav
- [ ] T13 Collections index + `/frames/[collection]` pages
- [ ] T14 MediaTile (image + video: poster, lazy, muted-loop preview)
- [ ] T15 Full-screen viewer (keyboard, touch swipe, swipe-down close, video controls, dvh + safe areas)

## Phase 4 — connect and polish
- [ ] T16 WorldSwitcher in both worlds
- [ ] T17 Per-world metadata/OG, canonical domain fix, sitemap
- [ ] T18 Accessibility pass (focus-visible, ARIA on menu, Lenis reduced motion)
- [ ] T19 Cross-device QA pass on the preview (test matrix, real phone, fix findings)
- [ ] T20 Playwright smoke tests with device projects on the preview deploy (incl. no-horizontal-scroll assertion)

## Phase 5 — launch
- [ ] Merge to `main`, verify production, update external links
