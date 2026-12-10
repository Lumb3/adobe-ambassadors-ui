import { expect, test } from 'vitest'
import { getSupabase } from '../../src/library/supabase'

const cases = [
  {
    table: 'blogs',
    select: 'id::text, title, body, published_at',
    row: {
      id: expect.stringMatching(/^-?\d+$/),
      title: expect.any(String),
      body: expect.any(String),
      published_at: expect.any(String),
    },
  },
  {
    table: 'events',
    select: 'id, title, starts_at, ends_at, location, is_online, description, location_url, rsvp_url',
    row: {
      id: expect.any(String),
      title: expect.any(String),
      starts_at: expect.any(String),
      ends_at: expect.any(String),
      location: expect.any(String),
      is_online: expect.any(Boolean),
      description: expect.any(String),
      location_url: expect.any(String),
      rsvp_url: expect.any(String),
    },
  },
  {
    table: 'board_members',
    select: 'id::text, name, role, major, photo_url, created_at',
    row: {
      id: expect.stringMatching(/^-?\d+$/),
      name: expect.any(String),
      role: expect.any(String),
      major: expect.any(String),
      photo_url: expect.any(String),
      created_at: expect.any(String),
    },
  },
]

test.each(cases)('anonymous clients can read the public columns of $table', async ({ table, select, row }) => {
  const { data, error } = await getSupabase().from(table).select(select).limit(3)

  expect(error).toBeNull()
  const rows = data ?? []
  expect(rows.length, `Expected at least one row visible to anon in ${table}`).toBeGreaterThan(0)
  for (const entry of rows) {
    expect(entry).toEqual(row)
  }
})
