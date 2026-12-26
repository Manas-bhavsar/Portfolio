# Design — worlds redesign

## Routing and layout
Explicit folders `app/dev` and `app/frames` (not route groups — a group's `page.tsx` would collide with the gate at `/`).
Root layout is minimal. Each world layout renders `<div data-world="slug" className={fontVars}>`; since it is in the static HTML, there is no theme flash.
During migration, `app/page.tsx` temporarily `redirect('/dev')` until the gate exists (T06).

## Registry
```ts
// lib/worlds/registry.ts
export interface WorldConfig {
  slug: string;            // "dev" | "frames" | ...
  title: string;           // card label
  tagline: string;
  href: string;            // "/dev"
  accent: string;          // CSS color used for hover ring / transition
  avatar: string;          // path under /public/worlds/<slug>/ (or Cloudinary public ID)
  status?: 'live' | 'soon';
}
export const worlds: WorldConfig[] = [ /* dev, frames */ ];
```
The gate maps over `worlds`. A `status: 'soon'` entry renders a disabled card (useful to preview 3+ worlds).

## Theming
Shared tokens remain in `:root`. Each world overrides what it needs:
```css
[data-world="dev"]    { --font-display: var(--font-anton), sans-serif; --font-body: var(--font-inter), sans-serif; }
[data-world="frames"] { /* own palette + fonts, defined in T12 */ }
```
`cursor: none` is scoped to `[data-world="dev"]` (and its `a`, `button`).

## Media model (frames)
```ts
interface MediaBase { id: string; publicId: string; alt: string; caption?: string; width: number; height: number; takenAt?: string; }
type Media =
  | (MediaBase & { type: 'image'; exif?: { camera?: string; lens?: string; settings?: string } })
  | (MediaBase & { type: 'video'; durationSec?: number; posterPublicId?: string });
interface Collection { slug: string; title: string; description?: string; cover: string /* publicId */; items: Media[]; }
```
Components read data only through `lib/worlds/frames/content.ts` (`getCollections()`, `getCollection(slug)`), so the source can later change from a TS file to Cloudinary tags/Search API without touching UI.

## Cloudinary helpers (`lib/cloudinary.ts`)
- `cldImageUrl(publicId, { width, quality? })` → `https://res.cloudinary.com/<cloud>/image/upload/f_auto,q_auto,w_<width>/<publicId>`
- `cldVideoUrl(publicId)` → `.../video/upload/f_auto,q_auto/<publicId>`
- `cldVideoPoster(publicId, { width })` → `.../video/upload/so_0,f_auto,q_auto,w_<width>/<publicId>.jpg`
- `cloudinaryLoader({ src, width, quality })` for `next/image` (src is a public ID). Using a custom loader means Cloudinary does the resizing, not Vercel's image optimizer.
- Throws a clear error in dev if the cloud-name env var is missing. Unit-tested.

## Gate behavior
Static server page; the interactive part (`WorldGate`) is a client component. "Last world" is stored client-side (cookie or localStorage) in a small hook, read in an effect, so `/` stays static. Selection transition: Framer Motion shared-element/zoom on the chosen avatar while others fade; `MotionConfig reducedMotion="user"` at the root turns it into a fade.

## Content update workflow (frames)
1. Upload to Cloudinary (put files in folders like `frames/street/`).
2. Copy the public ID (e.g. `frames/street/img_0142`).
3. Add an entry to `lib/worlds/frames/collections.ts` (width/height, alt, optional caption).
4. Push the branch, check the Vercel preview, merge.
Possible later upgrade (not in scope): fetch collections from Cloudinary tags at build time with a server-side secret.

## Responsive and device strategy
- **Mobile-first**: base styles are the phone layout; `min-width` queries at 640 / 1024 / 1440 add columns and larger type. Existing queries in the dev world are only rewritten where broken.
- **Units**: `min-height: 100vh; min-height: 100svh;` for sections; `dvh` for fixed overlays (menu, viewer). Root layout exports `viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' }`; fixed bars add `env(safe-area-inset-*)` padding.
- **Input modes**: hover styles only under `(hover: hover) and (pointer: fine)`; 44px minimum targets; Lenis does not hijack touch scrolling; `CustomCursor` stays off on touch devices.
- **Gate**: phone = 2-column grid of large cards (wraps if more worlds are added), tablet = same with larger avatars, desktop (≥1024) = single centered row. Tap selects immediately (no hover preview needed). Transition is lighter on touch.
- **Dev world**: Projects grid 3 → 2 → 1 columns; Hero name sized with `clamp()` and per-letter blur effect disabled below 640px; Contact form single column on phones; cards stack.
- **Frames world**: collection index 1 col (<640), 2 cols (≥640), 3 cols (≥1024). Photo grid is masonry/columns: 2 cols on phones and tablets, 3–4 on desktop. Each tile has fixed `aspect-ratio` from stored `width`/`height` to avoid layout shift. Video tiles show the poster only on touch/small screens (play happens in the viewer); on desktop they may do a muted looping preview on hover.
- **Viewer**: uses `dvh` and safe-area padding; swipe left/right to navigate, swipe down or tap ✕ (44px) to close; tap toggles UI; body scroll locked while open; survives orientation change; videos use native controls and `playsInline`.
- **Media delivery**: `sizes` per layout, e.g. `(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw`; loader caps requested width (viewer max 1600px, tiles max 800px); `preload="none"` on video; if `navigator.connection?.saveData` is true, show posters only.
- **Phone performance**: no large animated `filter: blur()`, limit simultaneous animations, `will-change` only where needed.
- **Test matrix** (manual + Playwright projects): 360×800 (small Android), 390×844 (iPhone), 768×1024 (iPad portrait), 1024×768 (iPad landscape), 844×390 (phone landscape), 1280×800, 1440×900, 1920×1080. Automated assertion on every route: `document.documentElement.scrollWidth <= window.innerWidth`.

## Testing
Vitest for registry, Cloudinary helpers, gate keyboard behavior, MediaTile/Viewer logic. Playwright smoke tests at the end (T20), run with device projects (Pixel 7, iPhone 14, iPad, Desktop Chrome): gate → each world, direct URLs, switcher, viewer keyboard.
