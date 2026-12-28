import type { Metadata, Viewport } from 'next'
import './globals.css'

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
    viewportFit: 'cover',
}

export const metadata: Metadata = {
    metadataBase: new URL('https://manas-bhavsar.vercel.app'),
    icons: {
        icon: '/favicon.svg',
    },
    title: 'Manas Bhavsar',
    description: 'Personal portfolio of Manas Bhavsar.',
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    )
}
