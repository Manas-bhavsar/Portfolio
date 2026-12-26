# Requirements — worlds redesign

## R1 Gate
As a visitor, I see a profile-select screen at `/` listing every world from the registry, so I can choose what I want to see.
- 1.1 The gate renders one card per registry entry (avatar, title, tagline).
- 1.2 Cards are keyboard operable (arrow keys move focus, Enter/Space selects) and are real links to the world's `href`.
- 1.3 The gate contains readable text (name and one-line intro) for search engines.
- 1.4 Selecting a card plays a short transition, then navigates. With reduced motion on, the transition is a simple fade.
- 1.5 The last chosen world is remembered client-side and highlighted as "continue" on return visits. The gate is still shown.
- 1.6 Adding an entry to the registry adds a card with no gate code changes.

## R2 Direct access
- 2.1 `/dev` and `/frames` load without visiting `/`.
- 2.2 Each world has its own metadata (title, description, OG image) and appears in the sitemap.

## R3 Developer world
- 3.1 `/dev` looks and behaves like the current `/` (sections, animation, smooth scroll, custom cursor, contact form).
- 3.2 All 21 existing tests still pass after the move.
- 3.3 The custom cursor and smooth scroll apply only inside the dev world.

## R4 Photography world
- 4.1 `/frames` lists collections; `/frames/[collection]` shows that collection's photos and videos.
- 4.2 Media is served from Cloudinary using public IDs; URLs are built only by `lib/cloudinary.ts`.
- 4.3 Images use `next/image` with the Cloudinary loader, correct `sizes`, and fixed aspect ratios (no layout shift).
- 4.4 Videos use native `<video>` with a poster, lazy loading, and no autoplay with sound.
- 4.5 A full-screen viewer supports images and videos, keyboard (←, →, Esc) and touch swipe.
- 4.6 Adding a photo/video or a new collection requires editing only `lib/worlds/frames/collections.ts` (plus uploading to Cloudinary).
- 4.7 The world has its own theme, font and link-based navigation.

## R5 Switching
- 5.1 Every page in each world has a way back to the gate / to the other worlds (`WorldSwitcher`).

## R6 Quality
- 6.1 `npm run lint`, `npm run build`, `npm test` pass on every task.
- 6.2 All animations respect `prefers-reduced-motion`.
- 6.3 All interactive elements have visible focus styles and are keyboard reachable.
- 6.4 One canonical domain is used across `metadataBase`, `og:url`, sitemap and robots.

## R7 Responsive and cross-device
- 7.1 No horizontal scrolling on any page at any width from 320px to 2560px.
- 7.2 The gate, `/dev` and `/frames` are fully usable and look intentional on: phone portrait (360–430px), phone landscape, tablet (768–1024px), laptop (1280–1440px) and large monitors (1920px+).
- 7.3 All interactive controls are at least 44×44 CSS px on touch devices.
- 7.4 Nothing essential is hover-only; hover effects are limited to devices with a fine pointer and hover support.
- 7.5 Full-height sections and overlays use dynamic viewport units; fixed UI stays clear of notches and the home indicator.
- 7.6 Gallery, viewer and gate work with touch (tap, swipe) as well as mouse and keyboard; videos play inline on iOS.
- 7.7 Images are requested at sizes appropriate to the viewport (`sizes`), so phones never download desktop-sized images.
- 7.8 Heavy effects (blur filters, parallax, custom cursor, smooth-scroll hijacking) are reduced or disabled on touch/small screens and with reduced motion.
- 7.9 Before launch, the preview is checked on at least one real iPhone or Android device.
