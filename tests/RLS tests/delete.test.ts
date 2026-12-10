import { getSupabase } from '../../src/library/supabase'
import { expect, test } from 'vitest'

test('a signed-out client gets a permission error on delete', async () => {
  const { data, error } = await getSupabase()
    .from('events')
    .delete()
    .is('id', null) // No event has a null primary key.

  expect(error).toMatchObject({
    code: '42501',
    message: 'permission denied for table events',
  })
  expect(data).toBeNull()
})
