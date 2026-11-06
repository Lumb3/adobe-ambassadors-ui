import { createClient } from '@supabase/supabase-js'
import type { SupabaseClient } from '@supabase/supabase-js'

let client: SupabaseClient | undefined

export function getSupabase() {
  const url = import.meta.env.VITE_SUPABASE_URL?.trim()
  const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim()

  if (!url || !key?.startsWith('sb_publishable_')) {
    throw new Error('Set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY before loading events.')
  }

  client ??= createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
    // Bypasses a Node.js crash during Vitest execution. 
    // Node lacks a built-in WebSocket object which Supabase looks for during initialization.
    // In the browser, this fallback is ignored and native WebSockets work normally.
    realtime: {
      transport: typeof WebSocket !== 'undefined' ? WebSocket : ({} as any)
    }
  })

  return client
}