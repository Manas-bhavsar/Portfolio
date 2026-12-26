import { render, screen, within } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'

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

// Filter out framer-motion specific props to avoid React warnings
function filterProps(props: Record<string, any>) {
    const {
        initial, animate, exit, whileInView, whileHover, whileTap,
        viewport, transition, variants, layout, layoutId,
        ...rest
    } = props
    return rest
}

import { Projects } from '@/components/sections/Projects'

describe('Projects Component', () => {
    it('renders exactly 5 project cards in correct DOM order', () => {
        render(<Projects />)

        const articles = screen.getAllByRole('article')
        expect(articles).toHaveLength(5)

        const expectedOrder = ['SalesDesk', 'Mark UI', 'Job Alert Scraper', 'ResuKnow', 'Doooodle']
        articles.forEach((article, index) => {
            expect(within(article).getByText(expectedOrder[index])).toBeInTheDocument()
        })
    })

    it('renders "Planned" status badge for Job Alert Scraper', () => {
        render(<Projects />)

        const articles = screen.getAllByRole('article')
        // Job Alert Scraper is the 3rd card (index 2)
        const jobAlertCard = articles[2]
        expect(within(jobAlertCard).getByText('Job Alert Scraper')).toBeInTheDocument()
        expect(within(jobAlertCard).getByText('Planned')).toBeInTheDocument()
    })

    it('does not render cards for "CYPHRA" or "Spirioology"', () => {
        render(<Projects />)

        expect(screen.queryByText('CYPHRA')).not.toBeInTheDocument()
        expect(screen.queryByText('Spirioology')).not.toBeInTheDocument()
    })

    it('renders a project card without link actions when liveUrl and githubUrl are absent', () => {
        render(<Projects />)

        const articles = screen.getAllByRole('article')
        // Job Alert Scraper (index 2) has no liveUrl or githubUrl
        const jobAlertCard = articles[2]
        expect(within(jobAlertCard).getByText('Job Alert Scraper')).toBeInTheDocument()

        // Should have no anchor elements for links
        const links = within(jobAlertCard).queryAllByRole('link')
        expect(links).toHaveLength(0)
    })

    it('displays the subtitle "Digit/Letter Recognizer" on the Doooodle card', () => {
        render(<Projects />)

        const articles = screen.getAllByRole('article')
        // Doooodle is the 5th card (index 4)
        const doooodleCard = articles[4]
        expect(within(doooodleCard).getByText('Doooodle')).toBeInTheDocument()
        expect(within(doooodleCard).getByText('Digit/Letter Recognizer')).toBeInTheDocument()
    })
})
