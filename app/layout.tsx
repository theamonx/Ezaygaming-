import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Archivo_Black, Manrope } from 'next/font/google'
import './globals.css'

const archivo = Archivo_Black({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-archivo',
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'UPLINK — Instant Game Top-Ups for PUBG, Roblox & More',
  description:
    'Top up PUBG Mobile UC, Robux, Free Fire Diamonds, Genesis Crystals, Valorant Points and Mobile Legends Diamonds in seconds. Fast, secure and available 24/7.',
  applicationName: 'UPLINK',
  keywords: [
    'game top up',
    'PUBG Mobile UC',
    'Roblox Robux',
    'Free Fire Diamonds',
    'Genshin Impact Genesis Crystals',
    'Valorant Points',
    'Mobile Legends Diamonds',
  ],
  openGraph: {
    title: 'UPLINK — Your game. Fully loaded.',
    description:
      'Instant top-ups for PUBG Mobile, Roblox, Free Fire, Genshin Impact, Valorant and Mobile Legends.',
    type: 'website',
    siteName: 'UPLINK',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'UPLINK — Your game. Fully loaded.',
    description:
      'Instant top-ups for PUBG Mobile, Roblox, Free Fire, Genshin Impact, Valorant and Mobile Legends.',
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#070b14',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${archivo.variable} ${manrope.variable} bg-background`}>
      <body>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
