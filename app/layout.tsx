import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://oystersart.com'),
  title: 'Oysters Art',
  description: 'Original works by Oysters Art.',
  openGraph: {
    title: 'Oysters Art',
    description: 'Original works by Oysters Art.',
    images: ['/hero.jpg'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
