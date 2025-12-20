import type { Metadata } from 'next'
import { Manrope, Rubik } from 'next/font/google'
import './globals.css'

const manrope = Manrope({
  weight: ['600', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-manrope',
})

const rubik = Rubik({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-rubik',
})

export const metadata: Metadata = {
  title: 'Framix - Premium UI Components',
  description: 'Access 27,000+ meticulously crafted UI components, design systems, and templates.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${manrope.variable} ${rubik.variable}`}>
      <body>{children}</body>
    </html>
  )
}

