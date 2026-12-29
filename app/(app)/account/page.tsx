import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { ThemeToggle } from '@/components/shared/theme-toggle'
import { Button } from '@/components/ui/button'
import { config } from '@/config'
import { createClient } from '@/lib/supabase/server'
import { signOut } from '@auth/actions/sign-out'

export const metadata: Metadata = { title: 'Account' }

async function getEmail() {
  if (!config.supabase.enabled) return null
  const supabase = await createClient()
  const { data } = await supabase.auth.getUser()
  if (!data.user) redirect('/login?redirect=/account')
  return data.user.email
}

export default async function AccountPage() {
  const email = await getEmail()

  return (
    <main className="mx-auto flex min-h-svh max-w-xl flex-col justify-center gap-6 p-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold tracking-tight">Account</h1>
        <ThemeToggle />
      </div>
      <p className="text-sm text-muted-foreground">
        {config.supabase.enabled
          ? `Signed in as ${email}.`
          : 'Supabase is not configured, so this page is open. Set the environment variables to protect it.'}
      </p>
      {config.supabase.enabled && (
        <form action={signOut}>
          <Button type="submit" variant="outline">
            Sign out
          </Button>
        </form>
      )}
    </main>
  )
}
