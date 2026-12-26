import { render, screen, within } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import type { Project } from '@/lib/types'

// ── Shared mutable fixture ────────────────────────────────────────────────────
// The siteConfig mock reads from this variable so individual tests can inject
// custom project arrays without module-cache tricks.
let mockProjects: Project[] | null = null

vi.mock('@/lib/worlds/dev/config', async (importOriginal) => {
    const real = await importOriginal<typeof import('@/lib/worlds/dev/config')>()
    return {
        ...real,
        get projects() {
            return mockProjects ?? real.projects
        },
    }
})

// Mock framer-motion to render as plain elements
vi.mock('framer-motion', () => ({
    motion: {
        div: ({ children, ...props }: any) => <div {...filterProps(props)}>{children}</div>,
        article: ({ children, ...props }: any) => <article {...filterProps(props)}>{children}</article>,
        section: ({ children, ...props }: any) => <section {...filterProps(props)}>{children}</section>,
    },
}))

// Mock next/image to render a plain img tag
vi.mock('next/image', () => ({
    // eslint-disable-next-line @next/next/no-img-element -- test mock; next/image cannot be used in Vitest/jsdom
    default: ({ src, alt, ...props }: any) => <img src={src} alt={alt} />,
}))

// Mock lucide-react to avoid SVG rendering issues
vi.mock('lucide-react', () => ({
    ArrowUpRight: () => null,
}))

// Filter out framer-motion specific props to avoid React warnings
function filterProps(props: Record<string, any>) {
    const {
        initial, animate, exit, whileInView, whileHover, whileTap,
        viewport, transition, variants, layout, layoutId,
        ...rest
    } = props
    return rest
}

import { Projects } from '@/components/dev/sections/Projects'

beforeEach(() => {
    // Reset to real data before each test
    mockProjects = null
})

describe('Projects Component', () => {
    it('renders exactly 4 project cards in correct DOM order', () => {
        render(<Projects />)

        const articles = screen.getAllByRole('article')
        expect(articles).toHaveLength(4)

        // Order matches lib/siteConfig.ts projects array: SalesDesk, Mark UI, ResuKnow, Doooodle
        const expectedOrder = ['SalesDesk', 'Mark UI', 'ResuKnow', 'Doooodle']
        articles.forEach((article, index) => {
            expect(within(article).getByText(expectedOrder[index])).toBeInTheDocument()
        })
    })

    it('does not render cards for "CYPHRA" or "Spirioology"', () => {
        render(<Projects />)

        expect(screen.queryByText('CYPHRA')).not.toBeInTheDocument()
        expect(screen.queryByText('Spirioology')).not.toBeInTheDocument()
    })

    it('displays the subtitle "Digit/Letter Recognizer" on the Doooodle card', () => {
        render(<Projects />)

        const articles = screen.getAllByRole('article')
        // Doooodle is the 4th card (index 3)
        const doooodleCard = articles[3]
        expect(within(doooodleCard).getByText('Doooodle')).toBeInTheDocument()
        expect(within(doooodleCard).getByText('Digit/Letter Recognizer')).toBeInTheDocument()
    })

    // ── Behavior tests using local fixture data ───────────────────────────────
    // These cover status badge rendering and absent-link behavior. A generic
    // fixture project is injected so the tests remain valid even if real data
    // changes again.

    it('renders a "Planned" status badge when a project has status: Planned', () => {
        mockProjects = [
            {
                id: 'fixture-1',
                title: 'Sample Planned Project',
                description: 'Fixture for testing status badge rendering.',
                tech: ['TypeScript'],
                featured: false,
                category: 'Backend',
                year: '2025',
                status: 'Planned',
            },
        ]

        render(<Projects />)

        expect(screen.getByText('Sample Planned Project')).toBeInTheDocument()
        expect(screen.getByText('Planned')).toBeInTheDocument()
    })

    it('renders no link elements when liveUrl and githubUrl are both absent', () => {
        mockProjects = [
            {
                id: 'fixture-2',
                title: 'Sample No-Links Project',
                description: 'Fixture for testing absent link rendering.',
                tech: ['TypeScript'],
                featured: false,
                category: 'Backend',
                year: '2025',
                // liveUrl and githubUrl intentionally omitted
            },
        ]

        render(<Projects />)

        const articles = screen.getAllByRole('article')
        expect(articles).toHaveLength(1)
        const links = within(articles[0]).queryAllByRole('link')
        expect(links).toHaveLength(0)
    })
})
