import type { WorldConfig } from '../types'

export const worlds: WorldConfig[] = [
    {
        slug: 'dev',
        title: 'Build',
        tagline: 'Code & motion',
        href: '/dev',
        accent: '#c8b39a',
        avatar: '/worlds/dev/avatar.svg',
        status: 'live',
    },
    {
        slug: 'frames',
        title: 'Frames',
        tagline: 'Photography & video',
        href: '/frames',
        accent: '#7eb8c9',
        avatar: '/worlds/frames/avatar.svg',
        status: 'soon',
    },
]

export function getWorld(slug: string): WorldConfig | undefined {
    return worlds.find((w) => w.slug === slug)
}
