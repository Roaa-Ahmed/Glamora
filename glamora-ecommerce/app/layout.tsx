import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { ThemeProvider } from '@/components/theme-provider'
import { I18nProvider } from '@/lib/i18n'
import { StoreProvider } from '@/lib/store'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Glamora | Makeup, Fashion & Electronics',
    template: '%s | Glamora',
  },
  description:
    'Glamora is a modern store for makeup, fashion and electronics: curated products, live prices and a fast, mobile-first shopping experience.',
  openGraph: {
    title: 'Glamora | Makeup, Fashion & Electronics',
    description:
      'Glamora is a modern store for makeup, fashion and electronics: curated products, live prices and a fast, mobile-first shopping experience.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          <I18nProvider>
            <StoreProvider>{children}</StoreProvider>
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
