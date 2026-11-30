import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'NovaMind Genix | Your Child\'s Safe AI Companion',
  description: 'The complete child safety platform: AI chat, voice calls, safe browsing, screen time tracking, robotics control, and parental controls. Built for NVIDIA Startup Program.',
  keywords: ['child safety', 'AI assistant', 'parental controls', 'safe browser', 'screen time', 'robotics', 'NVIDIA', 'offline AI'],
  authors: [{ name: 'Gunjan Kumar', url: 'https://github.com/gunjankumar' }],
  creator: 'Gunjan Kumar',
  publisher: 'NovaMind Genix',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://novamindgenix.com',
    title: 'NovaMind Genix | Your Child\'s Safe AI Companion',
    description: 'The complete child safety platform: AI chat, voice calls, safe browsing, screen time tracking, robotics control, and parental controls.',
    siteName: 'NovaMind Genix',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'NovaMind Genix - Your Child\'s Safe AI Companion',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NovaMind Genix | Your Child\'s Safe AI Companion',
    description: 'The complete child safety platform: AI chat, voice calls, safe browsing, screen time tracking, robotics control, and parental controls.',
    images: ['/og-image.png'],
    creator: '@gunjankumar',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#020617' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
      </head>
      <body className={`${inter.variable} font-sans antialiased bg-white dark:bg-dark-950 text-dark-900 dark:text-dark-50`}>
        {children}
      </body>
    </html>
  )
}