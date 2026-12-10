import { expect, test } from 'vitest'
import { getSupabase } from '../../src/library/supabase'
import { publicTables } from './tables'

test.each(publicTables)('anonymous clients cannot delete from %s', async (table) => {
  const { data, error } = await getSupabase()
    .from(table)
    .delete()
    .is('id', null)

  expect(error).toMatchObject({ code: '42501' })
  expect(data).toBeNull()
})
