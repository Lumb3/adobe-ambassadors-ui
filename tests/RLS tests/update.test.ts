import { expect, test } from 'vitest'
import { getSupabase } from '../../src/library/supabase'

test.each([
  { table: 'blogs', changes: { title: 'Permission probe' } },
  { table: 'events', changes: { title: 'Permission probe' } },
  { table: 'board_members', changes: { role: 'Permission probe' } },
])('anonymous clients cannot update $table', async ({ table, changes }) => {
  const { data, error } = await getSupabase()
    .from(table)
    .update(changes)
    .is('id', null) // A primary key cannot be null.

  expect(error).toMatchObject({ code: '42501' })
  expect(data).toBeNull()
})
