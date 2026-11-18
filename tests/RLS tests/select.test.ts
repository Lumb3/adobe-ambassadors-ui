import { getSupabase } from '../../src/lib/supabase'
import { expect, test } from 'vitest'

/**Test for events table */
test('an anon client can select all columns from events table', async () => {
  const { data, error } = await getSupabase()
    .from('events')
    .select('*')
    .limit(1)
    .single()
    
  expect(error).toBeNull()
  expect(data).toMatchObject({
    id: expect.any(String),
    title: expect.any(String),
    starts_at: expect.any(String),
    ends_at: expect.any(String),
    location: expect.any(String),
    is_online: expect.any(Boolean),
  })
})
/**Test for board_members table */
test('an anon client can select all columns from board_members table' , async () => {
  const {data, error} = await getSupabase()
    .from('board_members')
    .select('*')
    .limit(1)
    .single()
  console.log(data);
  expect(error).toBeNull();
});