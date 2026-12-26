# Requirements Document

## Introduction

This specification covers a content overhaul of Manas Bhavsar's portfolio website (Next.js, deployed at manas-bhavsar.vercel.app). The overhaul removes inflated statistics, replaces percentage-based skill bars with grouped tag/pill UI, fixes broken Open Graph meta tags, rewrites and reorders the Projects section with accurate descriptions, rewrites the Experience entry, and adds an event-organizing line. The visual design system (fonts, spacing, color tokens, animations) and the Education, Contact, and Hobbies sections remain untouched.

## Glossary

- **Portfolio_Site**: The Next.js portfolio application deployed at https://manas-bhavsar.vercel.app
- **Hero_Section**: The landing section rendered by `Hero.tsx`, containing the name block, info grid, stats bar, and social links
- **Stats_Bar**: The row of stat items (number + label pairs) rendered inside the Hero section from the `stats` array in `siteConfig.ts`
- **Skills_Section**: The section rendered by `Skills.tsx` displaying technical and communication skills
- **Skill_Tags**: Grouped pill/tag elements categorized by type (Languages, Frameworks, Styling, Backend/Tools)
- **Projects_Section**: The section rendered by `Projects.tsx` displaying project cards from the `projects` array in `siteConfig.ts`
- **Experience_Section**: The section rendered by `Experience.tsx` displaying work experience entries
- **OG_Meta**: The Open Graph and Twitter Card meta tags defined in `layout.tsx`
- **Layout_Metadata**: The exported `metadata` object in `app/layout.tsx` that defines site-wide meta tags

## Requirements

### Requirement 1: Remove Inflated Statistics

**User Story:** As a portfolio visitor, I want to see only truthful information, so that I can trust the content on the site.

#### Acceptance Criteria

1. WHEN the Portfolio_Site is rendered, THE Hero_Section SHALL NOT display a "3+ Years Experience" stat block
2. WHEN the Portfolio_Site is rendered, THE Hero_Section SHALL NOT display a "20+ Projects Built" stat block
3. WHEN the `stats` array in `siteConfig.ts` is empty, THE Hero_Section SHALL NOT render the Stats_Bar container element (the `.statsBar` div) in the DOM, leaving no residual spacing or empty wrapper element between the Info_Grid and the Social_Links sections
4. THE `siteConfig.ts` file SHALL export a `stats` constant set to an empty array (`[]`) with the existing `Stat[]` type preserved

### Requirement 2: Replace Skill Percentage Bars with Grouped Tags

**User Story:** As a portfolio visitor, I want to see skills organized by category as simple tags, so that I can quickly understand the developer's technology stack without misleading proficiency numbers.

#### Acceptance Criteria

1. WHEN the Skills_Section is rendered, THE Skills_Section SHALL display skills as grouped Skill_Tags and SHALL NOT display percentage progress bars or numeric proficiency indicators
2. THE Skills_Section SHALL display a "Languages" group containing the tags: TypeScript, JavaScript (ES6+)
3. THE Skills_Section SHALL display a "Frameworks" group containing the tags: React, Next.js
4. THE Skills_Section SHALL display a "Styling" group containing the tags: Tailwind CSS, Framer Motion
5. THE Skills_Section SHALL display a "Backend/Tools" group containing the tags: Node.js, REST APIs
6. THE Skills_Section SHALL display the groups in the following top-to-bottom order: Languages, Frameworks, Styling, Backend/Tools, with each group showing a visible category heading above its tags
7. THE Skills_Section SHALL render each Skill_Tag using the existing design system tokens (font-family, color, border, border-radius as a pill shape, and consistent padding)
8. THE Skills_Section SHALL apply Framer Motion entrance animations using whileInView with viewport once:true and spring transition type, matching the pattern used by other sections of the Portfolio_Site
9. WHEN the viewport width is 768px or less, THE Skills_Section SHALL stack groups vertically in a single column layout

### Requirement 3: Fix Broken Open Graph Image Meta Tags

**User Story:** As a portfolio owner sharing links on social media, I want Open Graph and Twitter Card images to resolve correctly, so that link previews display properly.

#### Acceptance Criteria

1. THE Layout_Metadata SHALL set the `metadataBase` to `https://manas-bhavsar.vercel.app` as a hardcoded production URL, not dependent on environment variables
2. WHEN a social media platform fetches page metadata, THE OG_Meta `og:image` tag SHALL resolve to the absolute URL `https://manas-bhavsar.vercel.app/images/og-image.jpg`
3. WHEN a social media platform fetches page metadata, THE OG_Meta `twitter:image` tag SHALL resolve to the absolute URL `https://manas-bhavsar.vercel.app/images/og-image.jpg`
4. IF the file `/public/images/og-image.jpg` does not exist, THEN THE Portfolio_Site SHALL include a placeholder OG image file at that path with dimensions of 1200x630 pixels in JPEG format
5. WHEN the OG image URL is requested via HTTP, THE Portfolio_Site SHALL respond with a status code 200 and a content-type of `image/jpeg`

### Requirement 4: Reorder and Rewrite Projects Section

**User Story:** As a portfolio visitor, I want to see an accurate, curated list of projects in priority order, so that I can understand the developer's real work.

#### Acceptance Criteria

1. THE Projects_Section SHALL render exactly five project entries in the following DOM source order (first to last): SalesDesk, Mark UI, Job Alert Scraper, ResuKnow, Doooodle
2. THE Projects_Section SHALL display "SalesDesk" with a description containing the following facts: migrated from localStorage to PostgreSQL + Prisma for multi-device access, hosted on Render + Supabase
3. THE Projects_Section SHALL display "Mark UI" with a description containing the following facts: published to npm as @markui/core, includes 18 components, and has been used by peers
4. THE Projects_Section SHALL display "Job Alert Scraper" with a visible status badge labeled "Planned" adjacent to the project title, indicating the project is in the planning phase — a self-motivated project to solve a personal job-search problem
5. THE Projects_Section SHALL display "ResuKnow" with a description containing the following facts: it is a team project (repo owner: meghp2356) where Manas developed the frontend and the API wrapper
6. THE Projects_Section SHALL display "Doooodle" with a subtitle or parenthetical "Digit/Letter Recognizer" and a description containing the following facts: CNN-based handwriting recognizer for digits and A–Z letters, live canvas frontend in Next.js, model training is still in progress
7. THE Projects_Section SHALL NOT render the project "CYPHRA" in any visible or hidden state within the section
8. THE Projects_Section SHALL NOT render the project "Spirioology" in any visible or hidden state within the section
9. IF a project entry lacks both a live URL and a source code URL, THEN THE Projects_Section SHALL still display the project card without link actions rather than omitting the project

### Requirement 5: Rewrite Internship/Experience Entry

**User Story:** As a portfolio visitor, I want to read an accurate description of the developer's internship, so that I understand the real scope of the work performed.

#### Acceptance Criteria

1. THE Experience_Section SHALL display an entry for "Ingenious Erectors" with the period "2025", showing the role title, a description, and associated technology tags
2. THE Experience_Section entry for Ingenious Erectors SHALL include a description that conveys building a complete attendance system for a school as a PHP full-stack project, referencing a working database and a multiple account system
3. THE Experience_Section entry for Ingenious Erectors SHALL NOT describe the work using the term "module" or language that reduces the scope to a partial feature or single component of a larger system
4. THE Experience_Section entry for Ingenious Erectors SHALL display technology tags that include PHP and MySQL

### Requirement 6: Add Event Organizing Line

**User Story:** As a portfolio visitor, I want to see the developer's event-organizing experience, so that I can appreciate leadership and coordination skills.

#### Acceptance Criteria

1. THE Experience_Section SHALL include an entry for event organizing rendered as a card in the experience grid, noting that Manas organized TechXtreme 2026 and Craftathon events
2. THE Experience_Section event-organizing card SHALL include in its description text the judge-to-problem-statement matching responsibility covering 8 tech domains
3. THE Experience_Section event-organizing card SHALL be rendered using the same card component, layout styles, and animation behavior as existing experience entries in the grid
4. WHEN the experience data array contains the event-organizing entry, THE Experience_Section SHALL display it within the same grid alongside other experience cards without requiring changes to the Experience component template

### Requirement 7: Preserve Untouched Sections

**User Story:** As a portfolio owner, I want the unrelated sections to remain intact, so that the overhaul does not introduce regressions.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL NOT modify the Education section component file, its CSS module file, or the education data in siteConfig.ts
2. THE Portfolio_Site SHALL NOT modify the Contact section component file, its CSS module file, or the contact data in siteConfig.ts
3. THE Portfolio_Site SHALL NOT modify the Hobbies section component file, its CSS module file, or the hobbies data in siteConfig.ts
4. THE Portfolio_Site SHALL preserve the globals.css file's CSS custom properties (color tokens, font families, spacing scale, transition easings, and duration values) unchanged across all modified sections
5. THE Portfolio_Site SHALL NOT contain any claims, statistics, project descriptions, or experience details that are absent from the siteConfig.ts data file
6. WHEN sections outside Education, Contact, and Hobbies are modified, THE Portfolio_Site SHALL retain the existing font families, spacing scale, and animation easing values defined in globals.css for those modified sections
