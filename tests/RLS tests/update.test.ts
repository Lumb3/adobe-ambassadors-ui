
import { getSupabase } from '../../src/lib/supabase'
import { expect, test } from 'vitest'
const expectedStatusCode = "42501";

test('public client cannot update location URL', async () => {
  const supabase = getSupabase();
  const id = 'creative-coffee';
  // Confirm the event exists and is readable.
  const { data: before, error: readError } = await supabase
    .from('events')
    .select('id, location_url')
    .eq('id', id)
    .single()

  expect(readError).toBeNull()
  expect(before).not.toBeNull()

  // Attempt unauthorized update.
  const { data, error } = await supabase
    .from('events')
    .update({ location_url: 'https://example.com/changed' })
    .eq('id', id)
    .select('id, location_url')

  // Permission error OR zero rows modified
  expect(error?.code).toBe(expectedStatusCode);
  expect(data).toBeNull();

  // Verify the database value is unchanged.
  const { data: after, error: afterError } = await supabase
    .from('events')
    .select('id, location_url')
    .eq('id', id)
    .single()

  expect(afterError).toBeNull()
  expect(after?.location_url).toBe(before?.location_url)
})
