import { getSupabase } from '../../lib/supabase'

// Matches the eight columns in public.events.
export type HomeEvent = {
  id: string
  title: string
  starts_at: string
  ends_at: string
  location: string
  is_online: boolean
  description: string
  created_at: string
}

export async function getHomeEvents(signal: AbortSignal): Promise<HomeEvent[]> {
  console.log("Get home events called");
  const { data, error } = await getSupabase()
    .from('events')
    .select('id, title, starts_at, ends_at, location, is_online, description, created_at')
    .gt('ends_at', new Date().toISOString())
    .order('starts_at', { ascending: true })
    .order('id', { ascending: true })
    .limit(3)
    .abortSignal(signal)
    .overrideTypes<HomeEvent[], { merge: false }>()
  console.log("Fetched data: ", data);
  if (error) throw error
  return data ?? []
}

// Display all campus events in Utah time, regardless of the visitor's timezone.
export function formatEventDate(value: string, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat('en-US', { ...options, timeZone: 'America/Denver' })
    .format(new Date(value))
}

export function formatEventTime(event: Pick<HomeEvent, 'starts_at' | 'ends_at'>) {
  const dayOptions: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'numeric', day: 'numeric' }
  const sameDay = formatEventDate(event.starts_at, dayOptions) === formatEventDate(event.ends_at, dayOptions)

  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Denver',
    hour: 'numeric',
    minute: '2-digit',
    timeZoneName: 'short',
    ...(!sameDay ? { month: 'short', day: 'numeric' } as const : {}),
  }).formatRange(new Date(event.starts_at), new Date(event.ends_at))
}
