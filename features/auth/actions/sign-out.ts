'use server'

import { redirect } from 'next/navigation'
import { config } from '@/config'
import { createClient } from '@/lib/supabase/server'

export async function signOut() {
  if (config.supabase.enabled) {
    const supabase = await createClient()
    await supabase.auth.signOut()
  }
  redirect('/login')
}
