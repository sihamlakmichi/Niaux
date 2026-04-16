import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { LanguageProvider } from '@/lib/language-context'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { Chatbot } from '@/components/chatbot'
import { ScrollProgress } from '@/components/scroll-progress'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: 'NEVUX Trading Academy | Professional Trading Education',
  description: 'Master trading with our 3-month program covering Price Action, Smart Money Concept, and ICT strategies. From beginner to institutional trader.',
  keywords: ['trading', 'forex', 'ICT', 'smart money', 'price action', 'trading academy', 'trading course'],
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <LanguageProvider>
          {children}
          <WhatsAppButton />
          <Chatbot />
          <ScrollProgress />
        </LanguageProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
