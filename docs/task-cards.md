# Task cards T00–T05b
Give ONE card at a time to the agent named in it. Paste the agent's report back to the architect (Claude) before starting the next card.

---
## T00 → Kiro — Branch and preview
**Goal:** Work happens off `main`, with a preview URL.
**Steps:**
1. `git checkout -b feat/worlds` and push it (`git push -u origin feat/worlds`).
2. In Vercel, confirm the branch produced a Preview deployment and note its URL.
**Acceptance:** Preview URL loads the current site unchanged.
**Don't touch:** any source file.
**Report:** the preview URL.

---
## T01 → Kiro — Track agent config + AGENTS.md
**Goal:** Specs/steering are versioned; all agents read the same rules.
**Steps:**
1. Add `AGENTS.md` (from this pack) to the repo root.
2. Put the pack's `.kiro/steering/*` and `.kiro/specs/worlds-redesign/*` in place.
3. In `.gitignore`, replace the line `/.kiro` with:
   ```
   /.kiro/*
   !/.kiro/steering/
   !/.kiro/specs/
   ```
4. In Antigravity, point its project rules at `AGENTS.md` (or copy its content into the rules file your version uses).
**Acceptance:** `git status` shows the new files as trackable; the old `portfolio-content-overhaul` spec is still present.
**Don't touch:** `app/`, `components/`, `lib/`.

---
## T02 → Kiro — Baseline fixes
**Goal:** A trustworthy lint/build/test baseline before any restructuring.
**Files:** `components/sections/Skills.module.css`, `lib/siteConfig.ts`, `lib/types.ts`, `eslint.config.mjs`, `package.json`.
**Steps:**
1. `Skills.module.css` uses undefined variables (`--font-mono`, `--font-heading`, `--color-text-primary`, `--color-text-secondary`, `--transition-fast`). Replace with the existing tokens (`--font-body`/`--font-display`, `--color-text`, `--color-text-light`, `--duration-fast`). Keep the intended look; use the other sections as reference.
2. Delete unused exports: `skills`, `communicationSkills`, `stats`, `testimonials`, and the unused `Stat`, `Testimonial`, `SiteConfig` types (check nothing imports them first).
3. Make linting real: use `eslint-config-next` (already installed) plus TypeScript linting; set `"lint": "eslint ."`. Fix or explicitly justify what it reports; do not disable rules wholesale.
4. Remove the unused `.page-transition-overlay` CSS and `--ease-out-quart` only if truly unreferenced.
**Acceptance:** `npm run lint`, `npm run build`, `npm test` all pass; 21 tests pass; Skills section visibly uses the site fonts/colors.
**Don't touch:** routing, layout files, other components' behavior.
**Report:** template from AGENTS.md + list of lint findings you fixed.

---
## T03 → Kiro — Move the developer site to /dev (no visual change)
**Goal:** `/dev` is exactly today's site. `/` temporarily redirects to `/dev`.
**Steps:**
1. Create `app/dev/page.tsx` with the content of the current `app/page.tsx`.
2. Create `app/dev/layout.tsx` that wraps children in `<div data-world="dev">` and renders `SmoothScroll` (and, for now, `CustomCursor`). Move the dev metadata (title, description, keywords, OG, Twitter) here.
3. Replace `app/layout.tsx` with a minimal root: `<html lang="en"><body>{children}</body></html>`, `globals.css` import, and a generic fallback `metadata` with `metadataBase`. No `SmoothScroll`/`CustomCursor` here.
4. Replace `app/page.tsx` with `redirect('/dev')` (temporary).
5. Move `components/layout/*` → `components/dev/layout/*`, `components/sections/*` → `components/dev/sections/*` (CSS Modules move with them). Move `lib/siteConfig.ts` → `lib/worlds/dev/config.ts`. Update every import (`@/…` paths) and the four test files.
6. `lib/types.ts` stays where it is.
**Acceptance:** `/dev` renders identically at desktop AND 390px wide (compare to the preview from T00); build output lists `/dev`; 21 tests pass; no leftover imports of old paths.
**Don't touch:** component logic, styles, content, `public/`.
**Report:** template + before/after file move list.

---
## T04 → Kiro — Scope globals to the dev world; fonts to next/font
**Goal:** Cursor, smooth scroll, and fonts belong to the dev world only.
**Steps:**
1. In `globals.css`, scope the hide-system-cursor rule (`cursor: none` on `body, a, button`) to `[data-world="dev"]`, `[data-world="dev"] a`, `[data-world="dev"] button`. Keep the touch-device behavior.
2. Make sure `CustomCursor` renders only inside the dev layout (move it to `components/shared/` if it will be reused; it must still only mount in the dev layout for now).
3. Remove the Google Fonts `@import`. In `app/dev/layout.tsx` load Anton and Inter with `next/font/google` (`variable: '--font-anton'`, `'--font-inter'`, `display: 'swap'`), apply the variable classes to the wrapper div, and add to `globals.css`:
   ```css
   [data-world="dev"] {
     --font-display: var(--font-anton), sans-serif;
     --font-body: var(--font-inter), -apple-system, BlinkMacSystemFont, sans-serif;
   }
   ```
**Acceptance:** `/dev` looks the same; the system cursor is visible on `/` (redirect) and anywhere outside `[data-world="dev"]`; no request to fonts.googleapis.com in the Network tab; lint/build/test pass.
**Don't touch:** section components, content.

---
## T05 → Kiro — Worlds registry and types
**Goal:** The single source of truth for the gate.
**Files:** `lib/worlds/registry.ts` (new), `lib/types.ts` (add `WorldConfig`), `__tests__/lib/registry.test.ts` (new), `public/worlds/dev/` and `public/worlds/frames/` (placeholder avatars: simple square SVGs for now).
**Steps:**
1. Add the `WorldConfig` interface and `worlds` array exactly as in `.kiro/specs/worlds-redesign/design.md` with two entries: `dev` (`/dev`) and `frames` (`/frames`, `status: 'soon'` until T13 is done).
2. Add a `getWorld(slug)` helper.
3. Tests: slugs are unique; every `href` starts with `/`; every avatar path exists in `public/`.
**Acceptance:** lint/build/test pass; tests above included.
**Don't touch:** the gate (not built yet), routing.

---
## T05b → Kiro — Responsive foundations + dev-world mobile audit
**Goal:** The shared base is device-safe, and the existing dev world works on phones and tablets before any new world is built on top of it.
**Read first:** `docs/responsive-checklist.md` and the "Responsive and device rules" in `AGENTS.md`.
**Steps:**
1. In `app/layout.tsx` export `viewport` (Next `Viewport` type): `{ width: 'device-width', initialScale: 1, viewportFit: 'cover' }`.
2. In `globals.css` add a comment documenting the breakpoint constants (640 / 1024 / 1440) and the mobile-first convention.
3. Replace `100vh` with `100vh` fallback + `100svh` on every full-height section (`min-height`), and use `dvh` for the full-screen menu overlay.
4. Add `env(safe-area-inset-*)` padding to fixed/edge elements: navbar, menu overlay, footer bottom area, contact form bottom.
5. Wrap hover-only styles in `@media (hover: hover) and (pointer: fine)`. List any content that is only reachable by hover and make it available on touch.
6. Make all buttons/links at least 44×44px tap targets (menu button, social links, form controls, resume buttons).
7. Audit `/dev` at 360×800, 390×844, 768×1024, 1024×768, 844×390, 1280×800, 1920×1080. Fix: horizontal overflow, clipped text, Projects grid (3 → 2 → 1 columns), Hero name sizing, Education/Experience card stacking, Contact form on phones, Footer wrapping.
8. Phones: disable the per-letter `filter: blur()` effect in `Hero` below 640px (and when reduced motion is on); confirm Lenis does not hijack touch scrolling (no `syncTouch`); confirm `CustomCursor` never renders on touch devices.
**Acceptance:** no horizontal scroll at any listed width (also 320px); at 1280 wide and above `/dev` looks the same as before except for the fixes you list; all targets ≥44px; lint/build/test pass.
**Don't touch:** content, routing, animation structure beyond step 8, `lib/`.
**Report:** AGENTS.md template + screenshots at 390 and 1280 wide + a list of what you fixed per section.

(Also: in **T03**, compare `/dev` against the old site at 390px wide as well as desktop; behavior must be identical, since T05b is where improvements start.)
