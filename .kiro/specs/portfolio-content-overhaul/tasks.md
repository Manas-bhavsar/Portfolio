# Implementation Plan: Portfolio Content Overhaul

## Overview

This plan implements the portfolio content overhaul in a bottom-up order: types first, then data layer, then components, then metadata/assets. Each task builds on prior work so there are no orphaned changes. The approach is data-driven — most visible changes come from updating `siteConfig.ts`, with minimal component template surgery (except the Skills section full rewrite).

## Tasks

- [x] 1. Update type definitions and data layer
  - [x] 1.1 Add new types to `lib/types.ts`
    - Add `SkillGroup` interface with `name: string` and `skills: string[]`
    - Add `ProjectStatus` type as `'Planned' | 'In Progress' | 'Completed'`
    - Add optional `subtitle?: string` field to `Project` interface
    - Add optional `status?: ProjectStatus` field to `Project` interface
    - Keep existing `Skill` and `CommunicationSkill` types untouched for backwards compatibility
    - _Requirements: 2.1, 4.4, 4.6_

  - [x] 1.2 Update `lib/siteConfig.ts` — empty stats and add skill groups
    - Set `stats` export to an empty array `[]` with `Stat[]` type preserved
    - Add new `skillGroups` export of type `SkillGroup[]` with four groups in order: Languages (TypeScript, JavaScript (ES6+)), Frameworks (React, Next.js), Styling (Tailwind CSS, Framer Motion), Backend/Tools (Node.js, REST APIs)
    - Import `SkillGroup` from `./types`
    - Keep existing `skills` and `communicationSkills` arrays unchanged
    - _Requirements: 1.4, 2.2, 2.3, 2.4, 2.5, 2.6_

  - [x] 1.3 Update `lib/siteConfig.ts` — rewrite projects array
    - Replace the projects array with exactly 5 entries in this order: SalesDesk, Mark UI, Job Alert Scraper, ResuKnow, Doooodle
    - SalesDesk: description mentions migration from localStorage to PostgreSQL + Prisma for multi-device access, hosted on Render + Supabase
    - Mark UI: description mentions published to npm as @markui/core, 18 components, used by peers
    - Job Alert Scraper: new entry with `status: 'Planned'`, no `liveUrl` or `githubUrl`
    - ResuKnow: description mentions team project (repo owner: meghp2356), Manas developed frontend and API wrapper
    - Doooodle: new entry with `subtitle: 'Digit/Letter Recognizer'`, description mentions CNN-based handwriting recognizer for digits and A–Z letters, Next.js canvas frontend, model training still in progress
    - Remove any entries for CYPHRA or Spirioology (neither exists currently, verify none are added)
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.9_

  - [x] 1.4 Update `lib/siteConfig.ts` — rewrite experience entries
    - Rewrite entry 1 (Ingenious Erectors): description emphasizes building a complete attendance system for a school as a PHP full-stack project, references working database and multiple account system; must NOT use the word "module"; tech tags include PHP and MySQL
    - Add entry 2 (Event Organizing): `company: 'TechXtreme 2026 & Craftathon'`, description mentions organizing TechXtreme 2026 and Craftathon events, judge-to-problem-statement matching across 8 tech domains
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 6.1, 6.2, 6.3, 6.4_

- [x] 2. Update Hero component for conditional stats rendering
  - [x] 2.1 Modify `components/sections/Hero.tsx`
    - Wrap the Stats Bar `<motion.div className={styles.statsBar}>` block in a `{stats.length > 0 && (...)}` conditional
    - When `stats` is empty, the entire `.statsBar` div is removed from the DOM (not hidden via CSS)
    - No other changes to the Hero component
    - _Requirements: 1.1, 1.2, 1.3_

  - [x] 2.2 Write unit tests for Hero conditional stats rendering
    - Test that Hero does NOT render `.statsBar` element when stats array is empty
    - Test that Hero renders `.statsBar` when stats array has items (regression guard)
    - _Requirements: 1.1, 1.2, 1.3_

- [x] 3. Rewrite Skills section component
  - [x] 3.1 Rewrite `components/sections/Skills.tsx`
    - Import `skillGroups` from `@/lib/siteConfig` instead of `skills` and `communicationSkills`
    - Render each group with a visible heading (`h3`) and child pill/tag spans
    - Use Framer Motion `whileInView` with `viewport={{ once: true }}` and spring transition type (`damping: 12, stiffness: 160`)
    - Remove all percentage bar and communication skills rendering
    - Groups rendered in order from the `skillGroups` array (Languages, Frameworks, Styling, Backend/Tools)
    - _Requirements: 2.1, 2.6, 2.7, 2.8_

  - [x] 3.2 Rewrite `components/sections/Skills.module.css`
    - Section layout: same `min-height: 100vh`, section padding, alt background
    - `.groups`: CSS Grid with `grid-template-columns: repeat(2, 1fr)` at desktop
    - `.tag`: pill shape with `border-radius: 100px`, `border: 1px solid var(--color-border-strong)`, `padding: 0.5rem 1rem`, `font-family: var(--font-body)`, `font-size: 0.8125rem`
    - Media query at `max-width: 768px`: groups stack to single column (`grid-template-columns: 1fr`)
    - Remove all bar track, dot, and communication block styles
    - _Requirements: 2.7, 2.9_

  - [x] 3.3 Write unit tests for Skills grouped tags rendering
    - Test that Skills renders all four group headings in correct order
    - Test that each group contains the expected tag text values
    - Test that no percentage indicators or progress bars are rendered
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6_

- [x] 4. Update Projects section component
  - [x] 4.1 Modify `components/sections/Projects.tsx`
    - Add conditional rendering of a status badge when `project.status` is defined: `{project.status && <span className={styles.statusBadge}>{project.status}</span>}`
    - Place badge adjacent to the project title inside `.contentHeader`
    - Add conditional rendering of subtitle when `project.subtitle` is defined: render it as a parenthetical or secondary line near the title
    - _Requirements: 4.4, 4.6, 4.9_

  - [x] 4.2 Update `components/sections/Projects.module.css`
    - Add `.statusBadge` class: `font-size: 0.625rem`, `font-weight: 600`, `letter-spacing: 0.08em`, `text-transform: uppercase`, `padding: 0.25rem 0.75rem`, `border: 1px solid var(--color-border-strong)`, `border-radius: 100px`, `color: var(--color-text-muted)`
    - Add `.subtitle` class for the subtitle rendering (muted color, smaller font)
    - _Requirements: 4.4, 4.6_

  - [x] 4.3 Write unit tests for Projects component
    - Test that exactly 5 project cards are rendered in correct DOM order (SalesDesk, Mark UI, Job Alert Scraper, ResuKnow, Doooodle)
    - Test that "Planned" status badge is rendered for Job Alert Scraper
    - Test that no cards for "CYPHRA" or "Spirioology" exist
    - Test that a project without liveUrl and githubUrl still renders its card without link actions
    - Test that Doooodle card displays the subtitle "Digit/Letter Recognizer"
    - _Requirements: 4.1, 4.4, 4.6, 4.7, 4.8, 4.9_

- [x] 5. Checkpoint - Verify data layer and components
  - Ensure all tests pass, ask the user if questions arise.

- [x] 6. Fix layout metadata and create OG image placeholder
  - [x] 6.1 Update `app/layout.tsx` metadata
    - Replace `metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000')` with `metadataBase: new URL('https://manas-bhavsar.vercel.app')`
    - Ensure `openGraph.images` and `twitter.images` paths resolve to `/images/og-image.jpg` (already set, just verify)
    - _Requirements: 3.1, 3.2, 3.3_

  - [x] 6.2 Create placeholder OG image at `public/images/og-image.jpg`
    - Create directory `public/images/` if it doesn't exist
    - Place a valid 1200×630 pixel JPEG placeholder image at the path
    - _Requirements: 3.4, 3.5_

  - [x] 6.3 Write unit tests for Experience section
    - Test that both experience entries render (Ingenious Erectors + Event Organizing)
    - Test that Ingenious Erectors description does NOT contain the word "module"
    - Test that Event Organizing card contains "8 tech domains" text
    - Test that Ingenious Erectors card includes PHP and MySQL tech tags
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 6.1, 6.2_

- [x] 7. Final checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- The Experience component template needs no changes — adding entries to `siteConfig.ts` (task 1.4) is sufficient since the component iterates over the array generically
- The old `skills` and `communicationSkills` exports in siteConfig remain for type compatibility but are no longer rendered
- No sections outside the scope (Education, Contact, Hobbies) are modified, satisfying Requirement 7

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1"] },
    { "id": 1, "tasks": ["1.2", "1.3", "1.4"] },
    { "id": 2, "tasks": ["2.1", "3.1", "3.2", "4.1", "4.2", "6.1", "6.2"] },
    { "id": 3, "tasks": ["2.2", "3.3", "4.3", "6.3"] }
  ]
}
```
