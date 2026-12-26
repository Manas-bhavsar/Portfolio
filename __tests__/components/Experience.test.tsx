import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { Experience } from '@/components/dev/sections/Experience'

// Mock framer-motion to render as plain elements
vi.mock('framer-motion', () => ({
    motion: {
        div: ({ children, ...props }: any) => <div {...filterDomProps(props)}>{children}</div>,
        section: ({ children, ...props }: any) => <section {...filterDomProps(props)}>{children}</section>,
    },
}))

// Filter out framer-motion specific props that aren't valid DOM attributes
function filterDomProps(props: Record<string, any>) {
    const invalidProps = [
        'initial', 'animate', 'exit', 'whileInView', 'whileHover',
        'whileTap', 'viewport', 'transition', 'variants',
        'transformPerspective',
    ]
    const filtered: Record<string, any> = {}
    for (const [key, value] of Object.entries(props)) {
        if (!invalidProps.includes(key)) {
            filtered[key] = value
        }
    }
    return filtered
}

describe('Experience Section', () => {
    it('renders both experience entries (Ingenious Erectors and Event Organizing)', () => {
        render(<Experience />)

        expect(screen.getByText('INGENIOUS ERECTORS')).toBeInTheDocument()
        expect(screen.getByText('TECHXTREME 2026 & CRAFTATHON')).toBeInTheDocument()
    })

    it('Ingenious Erectors description does NOT contain the word "module"', () => {
        render(<Experience />)

        // Find the description text associated with Ingenious Erectors
        const descriptions = document.querySelectorAll('p')
        const ingeniousCard = screen.getByText('INGENIOUS ERECTORS').closest('[class]')

        // Get all text content within the Ingenious Erectors card
        const cardText = ingeniousCard?.textContent || ''

        expect(cardText.toLowerCase()).not.toContain('module')
    })

    it('Event Organizing card contains "8 tech domains" text', () => {
        render(<Experience />)

        expect(screen.getByText(/8 tech domains/)).toBeInTheDocument()
    })

    it('Ingenious Erectors card includes PHP and MySQL tech tags', () => {
        render(<Experience />)

        expect(screen.getByText('PHP')).toBeInTheDocument()
        expect(screen.getByText('MySQL')).toBeInTheDocument()
    })
})
