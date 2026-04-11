import { createBrowserClient } from '@supabase/ssr'

const supabaseEnvError = {
  message:
    'Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY (or NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) in .env.local.',
}

export function createClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

  if (!supabaseUrl || !supabaseAnonKey) {
    return {
      auth: {
        signInWithPassword: async () => ({ data: null, error: supabaseEnvError }),
        signUp: async () => ({ data: null, error: supabaseEnvError }),
        signOut: async () => ({ error: supabaseEnvError }),
        resetPasswordForEmail: async () => ({ data: null, error: supabaseEnvError }),
      },
    } as any
  }

  return createBrowserClient(
    supabaseUrl,
    supabaseAnonKey,
  )
}
