import { getSupabase } from '../../src/library/supabase'
import { expect, test } from 'vitest'

test('a signed-out client gets a permission error on update', async () => {
  const { data, error } = await getSupabase()
    .from('events')
    .update({ location_url: 'https://example.com/rls-test' })
    .is('id', null) // No event has a null primary key.

  expect(error).toMatchObject({
    code: '42501',
    message: 'permission denied for table events',
  })
  expect(data).toBeNull()
});
