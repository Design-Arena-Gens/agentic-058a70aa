import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Social Media Automation Agent',
  description: 'Automate your social media posts with approval workflow',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
