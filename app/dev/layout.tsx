import type { Metadata } from 'next'
import { Anton, Inter } from 'next/font/google'
import { SmoothScroll } from '@/components/dev/layout/SmoothScroll'
import { CustomCursor } from '@/components/dev/layout/CustomCursor'

const anton = Anton({
    weight: '400',
    subsets: ['latin'],
    variable: '--font-anton',
    display: 'swap',
})

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
    display: 'swap',
})

export const metadata: Metadata = {
    title: 'Manas Bhavsar — Frontend Developer',
    description:
        'Portfolio of Manas Bhavsar — A frontend developer passionate about crafting pixel-perfect, accessible, and performant user interfaces.',
    keywords: ['frontend developer', 'react', 'next.js', 'portfolio', 'web developer'],
    authors: [{ name: 'Manas Bhavsar' }],
    openGraph: {
        title: 'Manas Bhavsar — Frontend Developer',
        description:
            'Portfolio of Manas Bhavsar — A frontend developer passionate about crafting pixel-perfect, accessible, and performant user interfaces.',
        url: 'https://manas-bhavsar.vercel.app',
        siteName: 'Manas Bhavsar Portfolio',
        images: [
            {
                url: '/images/og-image.jpg',
                width: 1200,
                height: 630,
                alt: 'Manas Bhavsar Portfolio',
            },
        ],
        locale: 'en_US',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Manas Bhavsar — Frontend Developer',
        description:
            'Portfolio of Manas Bhavsar — A frontend developer passionate about crafting pixel-perfect, accessible, and performant user interfaces.',
        images: ['/images/og-image.jpg'],
    },
}

export default function DevLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <div data-world="dev" className={`${anton.variable} ${inter.variable}`}>
            <CustomCursor />
            <SmoothScroll>
                {children}
            </SmoothScroll>
        </div>
    )
}
