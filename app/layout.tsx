import type { Metadata } from 'next'
import { Geist, Geist_Mono, IBM_Plex_Mono, Karla, Playfair_Display } from 'next/font/google'
import { TooltipProvider } from '@/components/ui/tooltip'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

const ibmPlexMono = IBM_Plex_Mono({
  variable: '--font-ibm-plex-mono',
  weight: ['300'],
  subsets: ['latin'],
})

/* Field Notes fonts */
const playfairDisplay = Playfair_Display({
  variable: '--font-playfair-display',
  weight: ['400', '500'],
  subsets: ['latin'],
})

const karla = Karla({
  variable: '--font-karla',
  weight: 'variable',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'VJ Wankhede — Portfolio',
  description:
    'Product Designer and Design Engineer specialising in agentic AI interfaces and scalable design systems.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${ibmPlexMono.variable} ${playfairDisplay.variable} ${karla.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">
          <TooltipProvider>{children}</TooltipProvider>
        </body>
    </html>
  )
}
