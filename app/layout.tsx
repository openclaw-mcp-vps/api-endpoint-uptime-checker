import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'API Uptime Checker — Monitor API Endpoints from User Locations',
  description: 'Monitor your API endpoints from multiple geographic locations. Track response times, get instant alerts on failures, and keep your SaaS running smoothly.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="201c9f39-7b1e-43f0-a0da-477b1bbee267"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
