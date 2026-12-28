import { existsSync } from 'fs'
import path from 'path'
import { describe, it, expect } from 'vitest'
import { worlds, getWorld } from '../../lib/worlds/registry'

describe('worlds registry', () => {
    it('has unique slugs', () => {
        const slugs = worlds.map((w) => w.slug)
        expect(new Set(slugs).size).toBe(slugs.length)
    })

    it('every href starts with /', () => {
        for (const world of worlds) {
            expect(world.href).toMatch(/^\//)
        }
    })

    it('every avatar path points to an existing file under public/', () => {
        const root = path.resolve(__dirname, '../../public')
        for (const world of worlds) {
            // avatar is a URL path like /worlds/dev/avatar.svg
            const filePath = path.join(root, world.avatar)
            expect(existsSync(filePath), `Missing: ${filePath}`).toBe(true)
        }
    })

    it('getWorld returns the matching entry by slug', () => {
        const dev = getWorld('dev')
        expect(dev).toBeDefined()
        expect(dev?.slug).toBe('dev')
        expect(dev?.href).toBe('/dev')

        const frames = getWorld('frames')
        expect(frames).toBeDefined()
        expect(frames?.slug).toBe('frames')
        expect(frames?.href).toBe('/frames')
    })

    it('getWorld returns undefined for an unknown slug', () => {
        expect(getWorld('unknown')).toBeUndefined()
        expect(getWorld('')).toBeUndefined()
    })

    it('every world has a non-empty title, tagline and accent', () => {
        for (const world of worlds) {
            expect(world.title.trim()).not.toBe('')
            expect(world.tagline.trim()).not.toBe('')
            expect(world.accent.trim()).not.toBe('')
        }
    })
})
