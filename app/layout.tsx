import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Poppins } from 'next/font/google'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Dorama Web — A Maior Biblioteca de Doramas. Assista Quando e Onde Quiser.',
  description:
    'Milhares de doramas coreanos, chineses, japoneses e tailandeses em Full HD. Sem anúncios. Acesso instantâneo. Novos lançamentos toda semana. Tenha acesso vitalício à Dorama Web.',
  generator: 'v0.app',
  keywords: [
    'dorama',
    'kdrama',
    'asian drama',
    'streaming',
    'korean drama',
    'chinese drama',
    'japanese drama',
    'thai drama',
  ],
  openGraph: {
    title: 'Dorama Web — A Maior Biblioteca de Doramas',
    description:
      'Thousands of Korean, Chinese, Japanese and Thai dramas in Full HD. No ads. Instant access.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#060606',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${poppins.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
