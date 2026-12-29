import type { ReactNode } from 'react'
import { ThemeProvider } from 'next-themes'
import NextTopLoader from 'nextjs-toploader'
import './globals.css'

export const dynamic = 'force-dynamic'

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      disableTransitionOnChange
    >
      <NextTopLoader color="var(--color-primary)" height={2} easing="linear" showSpinner={false} />
      {children}
    </ThemeProvider>
  )
}
