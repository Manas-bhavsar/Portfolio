import { useSyncExternalStore } from 'react'

function subscribe(query: string) {
    return (callback: () => void) => {
        const mql = window.matchMedia(query)
        mql.addEventListener('change', callback)
        return () => mql.removeEventListener('change', callback)
    }
}

function getSnapshot(query: string) {
    return () => window.matchMedia(query).matches
}

/**
 * SSR-safe media query hook using useSyncExternalStore.
 * Returns false on the server and during the first render, then
 * hydrates to the real match value.
 *
 * @param query - A valid CSS media query string, e.g. '(max-width: 640px)'
 */
export function useMediaQuery(query: string): boolean {
    return useSyncExternalStore(
        subscribe(query),
        getSnapshot(query),
        // Server / SSR snapshot: return false so hydration always starts disabled
        () => false,
    )
}
