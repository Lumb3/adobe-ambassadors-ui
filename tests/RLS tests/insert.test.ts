import { expect, test } from 'vitest'
import { getSupabase } from '../../src/library/supabase'
import { publicTables } from './tables'

test.each(publicTables)('anonymous clients cannot insert into %s', async (table) => {
  // Probe the SQL grant without sending a row that could be written.
  const { data, error } = await getSupabase().from(table).insert([])

  expect(error).toMatchObject({ code: '42501' })
  expect(data).toBeNull()
});

test.each(publicTables)('anonymous clients cannot upsert into %s', async (table) => {
  const { data, error } = await getSupabase().from(table).upsert([])

  expect(error).toMatchObject({ code: '42501' })
  expect(data).toBeNull()
});
