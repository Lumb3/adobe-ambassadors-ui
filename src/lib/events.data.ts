import { getSupabase } from './supabase'

// Public event fields returned by Supabase.
export type HomeEvent = {
  id: string
  title: string
  starts_at: string
  ends_at: string
  location: string
  location_url: string | null
  is_online: boolean
  description: string
}

export async function getHomeEvents(signal: AbortSignal): Promise<HomeEvent[]> {
  const { data, error } = await getSupabase()
    .from('events')
    .select('id, title, starts_at, ends_at, location, location_url, is_online, description')
    .gt('ends_at', new Date().toISOString()) // Return events that (end date > today)
    .order('starts_at', { ascending: true })
    .order('id', { ascending: true })
    .limit(3)
    .abortSignal(signal)
    .overrideTypes<HomeEvent[], { merge: false }>()
  console.log("Fetched data: ", data);
  if (error) throw error
  return data ?? []
}

export function getEventLocationUrl(value: HomeEvent['location_url']) {
  if (!value?.trim()) return null

  try {
    const url = new URL(value.trim())
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null
  } catch {
    return null
  }
}

// Display all campus events in Utah time, regardless of the visitor's timezone.
export function formatEventDate(value: string, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat('en-US', { ...options, timeZone: 'America/Denver' })
    .format(new Date(value))
}

export function formatEventSchedule(event: Pick<HomeEvent, 'starts_at' | 'ends_at'>) {
  const dayOptions: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'numeric', day: 'numeric' }
  const sameDay = formatEventDate(event.starts_at, dayOptions) === formatEventDate(event.ends_at, dayOptions)

  const range = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Denver',
    hour: 'numeric',
    minute: '2-digit',
    timeZoneName: 'short',
    ...(!sameDay ? { month: 'short', day: 'numeric' } as const : {}),
  }).formatRange(new Date(event.starts_at), new Date(event.ends_at))

  return sameDay
    ? `${formatEventDate(event.starts_at, { month: 'short', day: 'numeric' })} · ${range}`
    : range
}
