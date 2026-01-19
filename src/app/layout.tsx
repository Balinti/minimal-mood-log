import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Minimal Mood Log - Anxiety Moment Companion',
  description: 'A passive-first anxiety moments companion for busy professionals. 1-tap micro-interventions with before/after relief tracking.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-gray-50 min-h-screen">
        {children}
      </body>
    </html>
  )
}
