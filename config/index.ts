const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? ''

export const config = {
  supabase: {
    enabled: Boolean(supabaseUrl && supabaseAnonKey),
    url: supabaseUrl || 'https://disabled.supabase.co',
    anonKey: supabaseAnonKey || 'disabled',
  },
}
