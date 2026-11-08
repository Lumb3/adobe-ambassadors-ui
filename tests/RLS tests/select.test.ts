import { getSupabase } from '../../src/lib/supabase'
import { expect, test } from 'vitest'

test('a signed-out client can select all columns of an event', async () => {
  const { data, error } = await getSupabase()
    .from('events')
    .select('*')
    .limit(1)
    .single()
    
  expect(error).toBeNull()
  expect(data).toMatchObject({
    id: expect.any(String),
    title: expect.any(String),
  })
})
