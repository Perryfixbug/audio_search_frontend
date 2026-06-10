import type { Metadata } from 'next'
import './globals.css'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Providers } from './providers'

export const metadata: Metadata = {
  title: 'Bird Sound CBIR - Bird Sound Recognition System',
  description: 'Content-Based Image Retrieval System for bird sounds using AI and deep learning',
  keywords: ['bird', 'sound', 'recognition', 'cbir', 'ai', 'deep learning'],
  authors: [{ name: 'Bird Sound CBIR Team' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://bird-sound-cbir.com',
    siteName: 'Bird Sound CBIR',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="bg-white text-slate-950 dark:bg-slate-950 dark:text-slate-50">
        <Providers>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  )
}
