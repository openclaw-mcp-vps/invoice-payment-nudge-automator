import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Invoice Payment Nudge Automator — Stop Chasing Payments',
  description: 'Automate friendly, escalating payment reminders for overdue invoices. Built for freelancers, consultants, and small agencies billing $10k–100k annually.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a8e9ab12-3f88-4290-bd62-a4c659c7a67d"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
