import { getSupabase } from '../../src/lib/supabase'
import { expect, test } from 'vitest'

test.each(['insert', 'upsert'] as const)(
  'a signed-out client gets a permission error on %s',
  async (operation) => {
    // Check the write permission without supplying any rows to save.
    const { data, error } = await getSupabase().from('events')[operation]([])

    expect(error).toMatchObject({
      code: '42501',
      message: 'permission denied for table events',
    })
    expect(data).toBeNull()
  },
)
