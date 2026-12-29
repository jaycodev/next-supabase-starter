import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: {
    default: 'Next.js + Supabase Starter',
    template: '%s | Next.js + Supabase Starter',
  },
  description: 'Next.js + Supabase site & auth starter',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className="font-onest scroll-smooth">
      <body className="min-h-screen w-full overflow-x-hidden" suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}
