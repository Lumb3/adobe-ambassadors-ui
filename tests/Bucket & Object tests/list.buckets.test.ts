import { expect, test } from 'vitest'
import { getSupabase } from '../../src/library/supabase'

test('anonymous clients cannot enumerate buckets', async () => {
  const { data, error } = await getSupabase().storage.listBuckets()

  expect(error).toBeNull()
  expect(data).toEqual([])
})

test('anonymous clients cannot enumerate objects in board-photos', async () => {
  const { data, error } = await getSupabase().storage.from('board-photos').list('', { limit: 1 })

  expect(error).toBeNull()
  expect(data).toEqual([])
})
