import { getSupabase } from '../../src/lib/supabase'
import { expect, test } from 'vitest'

test('verify event is readable before update test', async () => {
  const { data, error } = await getSupabase()
    .from('events')
    .select('id, location_url')
    .eq('id', 'express-your-ideas')

  console.log({ data, error })

  expect(error).toBeNull()
  expect(data).toHaveLength(1)
})