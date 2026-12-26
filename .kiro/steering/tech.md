---
inclusion: always
---
# Tech

- Next.js 16.1.x App Router, React 19.2, TypeScript strict, npm.
- Styling: CSS Modules + CSS variables in `app/globals.css`. No Tailwind, no CSS-in-JS.
- Animation: Framer Motion 12. Smooth scroll: Lenis (dev world only).
- Tests: Vitest + @testing-library/react + jsdom. Config: `vitest.config.ts`, `vitest.setup.ts`.
- Lint: ESLint 9 flat config. Target: `eslint-config-next` + TypeScript rules, and the `lint` script must really run ESLint (currently it is an echo — fixed in T02).
- Fonts: `next/font/google`, per world, exposed as CSS variables.
- Media: Cloudinary (`NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`), custom `next/image` loader, URL helpers in `lib/cloudinary.ts`.
- Env vars: only `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` (contact form) and `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` (new).
- Responsive: mobile-first CSS, breakpoints 640 / 1024 / 1440 (constants, documented in `globals.css`), `svh`/`dvh` units, `env(safe-area-inset-*)`, `export const viewport` with `viewportFit: 'cover'` in the root layout, hover effects gated by `(hover: hover) and (pointer: fine)`.
- Canonical domain: one domain only for `metadataBase`, `og:url`, sitemap and robots (decided in T17).
