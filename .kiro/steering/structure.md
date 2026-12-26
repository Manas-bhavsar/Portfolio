---
inclusion: always
---
# Structure (target)

```
app/
  layout.tsx                 minimal root (html, body, MotionConfig, global CSS)
  page.tsx                   gate
  robots.ts  sitemap.ts
  dev/
    layout.tsx               <div data-world="dev">, SmoothScroll, CustomCursor, Navbar, Footer, dev fonts, dev metadata
    page.tsx                 the existing portfolio sections
  frames/
    layout.tsx               <div data-world="frames">, frames nav, frames fonts, frames metadata
    page.tsx                 collections index
    [collection]/page.tsx    one collection (generateStaticParams)
components/
  gate/        WorldGate.tsx, WorldCard.tsx
  dev/         layout/ (Navbar, Footer, SmoothScroll)   sections/ (Hero, About, ...)
  frames/      layout/   gallery/ (MediaTile, Viewer, ...)
  shared/      CustomCursor.tsx, WorldSwitcher.tsx
lib/
  types.ts
  cloudinary.ts              URL helpers + next/image loader
  worlds/
    registry.ts              list of worlds that drives the gate
    dev/config.ts            (was lib/siteConfig.ts)
    frames/collections.ts    data
    frames/content.ts        getCollections(), getCollection(slug) — the ONLY way components read frames data
__tests__/                   mirrors components/ and lib/
```

Naming: components PascalCase, one component per file with its `.module.css` beside it. Data accessors are functions, so the data source can change later without touching components.
