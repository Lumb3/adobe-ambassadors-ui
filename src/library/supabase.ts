/// <reference types="vite/client" />

import { createClient } from '@supabase/supabase-js'
import type { SupabaseClient } from '@supabase/supabase-js'

let client: SupabaseClient | undefined
const configError = 'Set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to connect to Supabase.'

export function getSupabase() {
  const configuredClient = getConfiguredSupabase()
  if (!configuredClient) throw new Error(configError)
  return configuredClient
}

export function getConfiguredSupabase() {
  const url = import.meta.env.VITE_SUPABASE_URL?.trim()
  const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim()

  if (!url && !key) return undefined
  if (!url || !key?.startsWith('sb_publishable_')) {
    throw new Error(configError)
  }

  client ??= createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  })

  return client
}
