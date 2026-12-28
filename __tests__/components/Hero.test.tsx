import { render } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'

// Mock framer-motion
vi.mock('framer-motion', () => ({
    motion: {
        div: ({ children, className, ...props }: any) => <div className={className}>{children}</div>,
        a: ({ children, className, ...props }: any) => <a className={className}>{children}</a>,
        span: ({ children, className, ...props }: any) => <span className={className}>{children}</span>,
    },
    useScroll: () => ({ scrollYProgress: { get: () => 0 } }),
    useTransform: () => ({ get: () => 0 }),
    useReducedMotion: () => false,
}))

// Mock useMediaQuery so tests don't require window.matchMedia
vi.mock('@/lib/hooks/useMediaQuery', () => ({
    useMediaQuery: () => false,
}))

// Mock lucide-react
vi.mock('lucide-react', () => ({
    ArrowDown: () => <svg data-testid="arrow-down" />,
}))

// Mock CSS modules
vi.mock('@/components/dev/sections/Hero.module.css', () => ({
    default: new Proxy({}, { get: (_, prop) => prop as string }),
}))

describe('Hero - Stats Bar conditional rendering', () => {
    it('does NOT render .statsBar element when stats array is empty', async () => {
        // Mock siteConfig with empty stats
        vi.doMock('@/lib/worlds/dev/config', () => ({
            personalInfo: {
                name: 'Test User',
                firstName: 'Test',
                lastName: 'User',
                title: 'Developer',
                tagline: 'Test tagline',
                bio: 'Test bio',
                email: 'test@test.com',
                location: 'Test',
                resumeUrl: '/resume.pdf',
                avatarUrl: '',
            },
            stats: [],
            socialLinks: [
                { name: 'GitHub', url: 'https://github.com', icon: 'github' },
            ],
        }))

        // Dynamically import Hero after mocking
        const { Hero } = await import('@/components/dev/sections/Hero')
        const { container } = render(<Hero />)

        const statsBar = container.querySelector('.statsBar')
        expect(statsBar).not.toBeInTheDocument()
    })

    it('renders .statsBar when stats array has items (regression guard)', async () => {
        // Reset modules to apply new mock
        vi.resetModules()

        // Re-mock framer-motion and lucide-react after module reset
        vi.doMock('framer-motion', () => ({
            motion: {
                div: ({ children, className, ...props }: any) => <div className={className}>{children}</div>,
                a: ({ children, className, ...props }: any) => <a className={className}>{children}</a>,
                span: ({ children, className, ...props }: any) => <span className={className}>{children}</span>,
            },
            useScroll: () => ({ scrollYProgress: { get: () => 0 } }),
            useTransform: () => ({ get: () => 0 }),
            useReducedMotion: () => false,
        }))

        vi.doMock('lucide-react', () => ({
            ArrowDown: () => <svg data-testid="arrow-down" />,
        }))

        vi.doMock('@/lib/hooks/useMediaQuery', () => ({
            useMediaQuery: () => false,
        }))

        vi.doMock('@/components/dev/sections/Hero.module.css', () => ({
            default: new Proxy({}, { get: (_, prop) => prop as string }),
        }))

        // Mock siteConfig with non-empty stats
        vi.doMock('@/lib/worlds/dev/config', () => ({
            personalInfo: {
                name: 'Test User',
                firstName: 'Test',
                lastName: 'User',
                title: 'Developer',
                tagline: 'Test tagline',
                bio: 'Test bio',
                email: 'test@test.com',
                location: 'Test',
                resumeUrl: '/resume.pdf',
                avatarUrl: '',
            },
            stats: [
                { number: '5+', label: 'Projects' },
                { number: '1+', label: 'Years' },
            ],
            socialLinks: [
                { name: 'GitHub', url: 'https://github.com', icon: 'github' },
            ],
        }))

        // Dynamically import Hero after mocking
        const { Hero } = await import('@/components/dev/sections/Hero')
        const { container } = render(<Hero />)

        const statsBar = container.querySelector('.statsBar')
        expect(statsBar).toBeInTheDocument()
    })
})
