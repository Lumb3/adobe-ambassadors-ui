import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { getEvents } from '../src/siteData.js'

beforeEach(() => {
  vi.stubEnv('VITE_SUPABASE_URL', 'https://test.supabase.co')
  vi.stubEnv('VITE_SUPABASE_PUBLISHABLE_KEY', 'sb_publishable_test')
})

afterEach(() => {
  vi.unstubAllEnvs()
  vi.restoreAllMocks()
})

test('loads chronological events and assigns their calendar date in Mountain Time', async () => {
  const row = {
    id: 'evening lab',
    title: 'Evening Lab',
    starts_at: '2027-06-02T04:30:00+00:00',
    ends_at: '2027-06-02T07:30:00+00:00',
    location: 'Workshop room',
    is_online: true,
    description: 'Make a poster.',
    location_url: 'https://example.com/room',
    rsvp_url: 'https://example.com/rsvp',
    category: null,
  }
  const request = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json([row]))
  const { signal } = new AbortController()

  await expect(getEvents(signal)).resolves.toEqual([{
    id: row.id,
    title: row.title,
    date: '2027-06-01',
    startsAt: new Date(row.starts_at),
    endsAt: new Date(row.ends_at),
    category: undefined,
    description: row.description,
    location: { name: row.location, url: row.location_url, isOnline: true },
    registrationUrl: row.rsvp_url,
  }])

  const [[input, options]] = request.mock.calls
  const url = new URL(input)
  expect(url.origin + url.pathname).toBe('https://test.supabase.co/rest/v1/events')
  expect(url.searchParams.get('select')).toBe(Object.keys(row).join(','))
  expect(url.searchParams.get('order')).toBe('starts_at.asc,id.asc')
  expect(options.signal).toBe(signal)
})

test('surfaces an events query failure', async () => {
  const error = { code: '42501', message: 'permission denied for table events' }
  vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(error, { status: 403 }))

  await expect(getEvents()).rejects.toMatchObject(error)
})
