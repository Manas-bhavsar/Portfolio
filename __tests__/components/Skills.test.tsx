import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import Skills from '@/components/dev/sections/Skills'
import { skillGroups } from '@/lib/worlds/dev/config'

// Mock framer-motion to render as plain divs
vi.mock('framer-motion', () => ({
    motion: {
        div: ({
            children,
            ...props
        }: React.PropsWithChildren<Record<string, unknown>>) => (
            <div {...filterDomProps(props)}>{children}</div>
        ),
    },
}))

// Filter out framer-motion specific props that aren't valid DOM attributes
function filterDomProps(props: Record<string, unknown>) {
    const invalidProps = [
        'initial',
        'animate',
        'exit',
        'whileInView',
        'viewport',
        'transition',
        'variants',
        'whileHover',
        'whileTap',
        'whileFocus',
        'whileDrag',
        'drag',
        'dragConstraints',
        'layout',
        'layoutId',
    ]
    const filtered: Record<string, unknown> = {}
    for (const [key, value] of Object.entries(props)) {
        if (!invalidProps.includes(key)) {
            filtered[key] = value
        }
    }
    return filtered
}

describe('Skills Component', () => {
    describe('Group headings rendered in correct order', () => {
        it('renders all four group headings', () => {
            render(<Skills />)

            const headings = screen.getAllByRole('heading', { level: 3 })
            expect(headings).toHaveLength(4)
        })

        it('renders group headings in the correct order: Languages, Frameworks, Styling, Backend/Tools', () => {
            render(<Skills />)

            const headings = screen.getAllByRole('heading', { level: 3 })
            const headingTexts = headings.map((h) => h.textContent)

            expect(headingTexts).toEqual([
                'Languages',
                'Frameworks',
                'Styling',
                'Backend/Tools',
            ])
        })
    })

    describe('Each group contains the expected tag text values', () => {
        it('Languages group contains TypeScript and JavaScript (ES6+)', () => {
            render(<Skills />)

            expect(screen.getByText('TypeScript')).toBeInTheDocument()
            expect(screen.getByText('JavaScript (ES6+)')).toBeInTheDocument()
        })

        it('Frameworks group contains React and Next.js', () => {
            render(<Skills />)

            expect(screen.getByText('React')).toBeInTheDocument()
            expect(screen.getByText('Next.js')).toBeInTheDocument()
        })

        it('Styling group contains Tailwind CSS and Framer Motion', () => {
            render(<Skills />)

            expect(screen.getByText('Tailwind CSS')).toBeInTheDocument()
            expect(screen.getByText('Framer Motion')).toBeInTheDocument()
        })

        it('Backend/Tools group contains Node.js and REST APIs', () => {
            render(<Skills />)

            expect(screen.getByText('Node.js')).toBeInTheDocument()
            expect(screen.getByText('REST APIs')).toBeInTheDocument()
        })

        it('all skills from siteConfig are rendered', () => {
            render(<Skills />)

            for (const group of skillGroups) {
                for (const skill of group.skills) {
                    expect(screen.getByText(skill)).toBeInTheDocument()
                }
            }
        })
    })

    describe('No percentage indicators or progress bars are rendered', () => {
        it('does not render any elements containing "%" text', () => {
            const { container } = render(<Skills />)

            const allText = container.textContent || ''
            expect(allText).not.toContain('%')
        })

        it('does not render any elements with progress-related class names', () => {
            const { container } = render(<Skills />)

            const progressElements = container.querySelectorAll(
                '[class*="progress"], [class*="bar"], [class*="Progress"], [class*="Bar"]'
            )
            expect(progressElements).toHaveLength(0)
        })

        it('does not render any progress or meter HTML elements', () => {
            const { container } = render(<Skills />)

            const progressEl = container.querySelectorAll('progress')
            const meterEl = container.querySelectorAll('meter')
            expect(progressEl).toHaveLength(0)
            expect(meterEl).toHaveLength(0)
        })
    })
})
