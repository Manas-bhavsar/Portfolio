# Design Document: Portfolio Content Overhaul

## Overview

This design covers the technical implementation of the portfolio content overhaul. The changes span the data layer (`types.ts`, `siteConfig.ts`), four section components (`Hero`, `Skills`, `Projects`, `Experience`), the root layout metadata, and a new static asset. The visual design system (fonts, colors, spacing, animations) remains unchanged — only data and rendering logic are modified.

### Scope Summary

| Layer | Files Changed |
|-------|--------------|
| Types | `lib/types.ts` |
| Data | `lib/siteConfig.ts` |
| Components | `Hero.tsx`, `Skills.tsx`, `Skills.module.css`, `Projects.tsx`, `Projects.module.css`, `Experience.tsx` |
| Layout | `app/layout.tsx` |
| Assets | `public/images/og-image.jpg` (new) |

### Design Rationale

- **Data-driven rendering**: All content changes are made in `siteConfig.ts`. Components read from exports and render accordingly, minimizing template changes.
- **Type safety**: New data structures (skill groups, project status) are modeled in `types.ts` first, then consumed by config and components.
- **Minimal component surgery**: Where possible, changes are additive (conditional rendering, new CSS classes) rather than full rewrites. The Skills section is the exception — it gets a complete rewrite since the UI paradigm changes from progress bars to grouped tags.

---

## Architecture

The existing architecture remains unchanged: a single-page Next.js App Router app with a centralized data layer and presentational components.

```mermaid
graph TD
    A[app/layout.tsx] --> B[app/page.tsx]
    B --> C[Hero.tsx]
    B --> D[Skills.tsx]
    B --> E[Projects.tsx]
    B --> F[Experience.tsx]
    
    G[lib/types.ts] --> H[lib/siteConfig.ts]
    H --> C
    H --> D
    H --> E
    H --> F
    
    I[public/images/og-image.jpg] -.-> A
```

### Change Flow

1. **types.ts** — Add `SkillGroup`, `ProjectStatus` types; update `Project` interface
2. **siteConfig.ts** — Empty stats, new skill groups data, reordered/rewritten projects, updated experience entries
3. **Hero.tsx** — Conditional rendering when stats is empty
4. **Skills.tsx + Skills.module.css** — Full rewrite to grouped tags layout
5. **Projects.tsx + Projects.module.css** — Add status badge rendering
6. **Experience.tsx** — No template changes needed (data-driven)
7. **app/layout.tsx** — Hardcode `metadataBase`
8. **public/images/og-image.jpg** — Create placeholder file

---

## Components and Interfaces

### Hero Component Changes

**File:** `components/sections/Hero.tsx`

**Change:** Wrap the Stats Bar `<motion.div>` in a conditional that checks `stats.length > 0`. When the array is empty, the entire `.statsBar` wrapper is removed from the DOM (not hidden via CSS).

```tsx
{stats.length > 0 && (
  <motion.div className={styles.statsBar} ...>
    {stats.map(...)}
  </motion.div>
)}
```

**Impact:** The `margin-bottom: 2.5rem` on `.statsBar` disappears with the element, so the social links will naturally follow the info grid with the existing spacing from `.infoGrid`'s `margin-bottom`.

---

### Skills Component Rewrite

**File:** `components/sections/Skills.tsx`

**Change:** Complete rewrite. The new component:
1. Imports `skillGroups` (new export) from `siteConfig.ts`
2. Renders each group as a titled section with pill/tag children
3. Uses Framer Motion `whileInView` with spring transitions (matching existing section patterns)
4. Removes the communication skills panel entirely (replaced by grouped tags)

**New component structure:**
```tsx
<section id="skills">
  <div className={styles.inner}>
    <div className={styles.header}>
      <span className={styles.eyebrow}>05 — Expertise</span>
      <h2 className={styles.title}>SKILLS</h2>
    </div>
    <div className={styles.groups}>
      {skillGroups.map(group => (
        <motion.div className={styles.group} whileInView={...}>
          <h3 className={styles.groupTitle}>{group.name}</h3>
          <div className={styles.tags}>
            {group.skills.map(skill => (
              <span className={styles.tag}>{skill}</span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  </div>
</section>
```

**CSS Module Rewrite** (`Skills.module.css`):
- Section layout: same `min-height: 100vh`, `var(--section-padding)`, `var(--color-bg-alt)` background
- `.groups`: CSS Grid with `grid-template-columns: repeat(2, 1fr)` at desktop, `1fr` at ≤768px
- `.tag`: pill shape using `border-radius: 100px`, `border: 1px solid var(--color-border-strong)`, `padding: 0.5rem 1rem`, `font-family: var(--font-body)`, `font-size: 0.8125rem`
- Animations: `whileInView` with `{ once: true }` viewport, spring transition (`damping: 12, stiffness: 160`)

---

### Projects Component Changes

**File:** `components/sections/Projects.tsx`

**Change:** Add conditional rendering for a status badge when `project.status` is defined.

```tsx
{project.status && (
  <span className={styles.statusBadge}>{project.status}</span>
)}
```

The badge is placed adjacent to the project title in the `.contentHeader` div.

**CSS addition** (`Projects.module.css`):
```css
.statusBadge {
  font-size: 0.625rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 0.25rem 0.75rem;
  border: 1px solid var(--color-border-strong);
  border-radius: 100px;
  color: var(--color-text-muted);
}
```

**No link section change needed** — the existing template already only renders links when `liveUrl` or `githubUrl` is truthy. If both are absent, the `.links` div is effectively empty (no anchors rendered).

---

### Experience Component

**File:** `components/sections/Experience.tsx`

**Change:** None. The component already iterates over the `experience` array and renders cards generically. Adding or modifying entries in `siteConfig.ts` is sufficient.

---

### Layout Metadata Fix

**File:** `app/layout.tsx`

**Change:** Replace the environment-variable-based `metadataBase` with a hardcoded URL:

```tsx
metadataBase: new URL('https://manas-bhavsar.vercel.app'),
```

This ensures OG image URLs resolve correctly in all environments (build time, dev, production) without relying on `NEXT_PUBLIC_SITE_URL`.

---

## Data Models

### New Types (`lib/types.ts`)

```typescript
/** A named group of skill tags displayed as pills */
export interface SkillGroup {
  name: string        // e.g. "Languages", "Frameworks"
  skills: string[]    // e.g. ["TypeScript", "JavaScript (ES6+)"]
}

/** Optional status for projects (e.g. "Planned", "In Progress") */
export type ProjectStatus = 'Planned' | 'In Progress' | 'Completed'
```

**Updated `Project` interface:**
```typescript
export interface Project {
  id: string
  title: string
  subtitle?: string          // NEW — e.g. "Digit/Letter Recognizer"
  description: string
  tech: string[]
  image?: string
  liveUrl?: string
  githubUrl?: string
  featured: boolean
  category: string
  year: string
  status?: ProjectStatus     // NEW — optional badge label
}
```

The existing `Skill`, `CommunicationSkill` types remain (not deleted) for backwards compatibility but are no longer actively used by the Skills component.

---

### Data Changes (`lib/siteConfig.ts`)

#### Stats — Emptied
```typescript
export const stats: Stat[] = []
```

#### Skill Groups — New Export
```typescript
export const skillGroups: SkillGroup[] = [
  {
    name: 'Languages',
    skills: ['TypeScript', 'JavaScript (ES6+)'],
  },
  {
    name: 'Frameworks',
    skills: ['React', 'Next.js'],
  },
  {
    name: 'Styling',
    skills: ['Tailwind CSS', 'Framer Motion'],
  },
  {
    name: 'Backend/Tools',
    skills: ['Node.js', 'REST APIs'],
  },
]
```

The old `skills` and `communicationSkills` arrays remain exported (unused by UI, preserving type compatibility).

#### Projects — Reordered and Rewritten (5 entries)

| Order | Title | Key Changes |
|-------|-------|-------------|
| 1 | SalesDesk | Description rewritten: localStorage→PostgreSQL+Prisma migration, Render+Supabase hosting |
| 2 | Mark UI | Description rewritten: published @markui/core on npm, 18 components, used by peers |
| 3 | Job Alert Scraper | NEW entry, `status: 'Planned'`, no liveUrl/githubUrl |
| 4 | ResuKnow | Description rewritten: team project (meghp2356 repo), Manas did frontend + API wrapper |
| 5 | Doooodle | NEW entry, `subtitle: 'Digit/Letter Recognizer'`, CNN-based, Next.js canvas, training in progress |

CYPHRA and Spirioology are removed (they don't exist in current data, so nothing to delete).

#### Experience — Updated + New Entry

Entry 1 (Ingenious Erectors): Description rewritten to emphasize building a **complete attendance system** (not a "module"), referencing working database and multiple account system. Tech tags include PHP, MySQL.

Entry 2 (NEW — Event Organizing):
```typescript
{
  id: '2',
  title: 'Event Organizer',
  company: 'TechXtreme 2026 & Craftathon',
  period: '2025-2026',
  description: 'Organized TechXtreme 2026 and Craftathon events. Managed judge-to-problem-statement matching across 8 tech domains, coordinating logistics and evaluation criteria.',
  tech: ['Event Management', 'Team Coordination'],
}
```

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

This feature is primarily a content/UI overhaul with hardcoded data. Most acceptance criteria are fixed-content assertions best verified with example-based tests. However, two conditional rendering invariants hold universally across any valid project data and are suitable for property-based verification:

### Property 1: Status badge rendering invariant

*For any* project entry with a defined `status` field, the rendered project card SHALL contain a visible badge element displaying that status text. Conversely, for any project entry where `status` is undefined, no badge element SHALL be rendered within that card.

**Validates: Requirements 4.4**

### Property 2: Card rendering without link actions

*For any* project entry where both `liveUrl` and `githubUrl` are undefined or empty, the project card SHALL still be rendered in the DOM and SHALL NOT contain any anchor/link elements in its actions area.

**Validates: Requirements 4.9**

### Property 3: Rendered project order matches data order

*For any* non-empty array of project entries passed to the Projects component, the DOM order of rendered project cards SHALL match the source array index order exactly.

**Validates: Requirements 4.1**

> **Note:** Given that the project data is hardcoded and the input space is small, these properties are best validated with example-based unit tests rather than full property-based test infrastructure (100+ iterations). The properties above document the expected invariants; the Testing Strategy section specifies the practical test approach.

---

## Error Handling

This feature is content/rendering-focused with minimal error paths:

| Scenario | Handling |
|----------|----------|
| Empty `stats` array | Conditional render removes Stats Bar from DOM — no error state needed |
| Project missing `liveUrl` and `githubUrl` | Existing template already handles this (links section renders empty) |
| Project missing `status` | Optional field — badge not rendered when undefined |
| Project missing `subtitle` | Optional field — not rendered when undefined |
| OG image file missing at build time | Next.js serves 404 for the path — mitigated by creating placeholder file |
| `skillGroups` array empty | Groups container renders empty — edge case unlikely since data is hardcoded |

No new error boundaries, try/catch blocks, or fallback UI are required.

---

## Testing Strategy

### Why Property-Based Testing Does Not Apply

This feature consists of:
- Static content changes (data rewriting in `siteConfig.ts`)
- Conditional UI rendering (empty array → hide element)
- CSS layout changes (tags instead of bars)
- Metadata configuration (hardcoded URL)

There are no pure functions with varying inputs, no parsers, no serializers, no algorithms, and no business logic that varies meaningfully across an input space. The "inputs" are hardcoded data arrays. PBT would provide no value here.

### Recommended Testing Approach

**Unit Tests (example-based):**
1. Hero renders without `.statsBar` when stats array is empty
2. Hero renders `.statsBar` when stats array has items (regression guard)
3. Skills renders all four group headings in correct order
4. Skills renders correct tag text within each group
5. Projects renders exactly 5 cards in the specified DOM order
6. Projects renders status badge with "Planned" text for Job Alert Scraper
7. Projects does NOT render cards for "CYPHRA" or "Spirioology"
8. Projects renders card without link actions when both URLs are absent
9. Experience renders both entries (Ingenious Erectors + Event Organizing)
10. Experience Ingenious Erectors description does NOT contain the word "module"
11. Experience Event Organizing card contains "8 tech domains" text

**Integration/Visual Tests:**
- Verify `metadataBase` resolves OG image to absolute URL `https://manas-bhavsar.vercel.app/images/og-image.jpg`
- Verify `/images/og-image.jpg` returns 200 with `image/jpeg` content-type (after placeholder is created)
- Responsive snapshot at 768px confirms Skills groups stack to single column

**Manual Verification:**
- Social media link preview (paste URL into Twitter/LinkedIn/Facebook share debugger)
- Visual inspection of tag pill styling against design system tokens
- Animation behavior on scroll (Framer Motion `whileInView`)
