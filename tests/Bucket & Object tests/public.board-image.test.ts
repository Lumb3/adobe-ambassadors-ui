import { expect, test } from 'vitest'
import { getSupabase } from '../../src/library/supabase'

test('a linked board portrait can be fetched without credentials', async () => {
  const supabase = getSupabase()
  const { data: { publicUrl: prefix } } = supabase.storage.from('board-photos').getPublicUrl('')
  const { data, error } = await supabase.from('board_members')
    .select('photo_url')
    .like('photo_url', prefix + '%')
    .limit(1)

  expect(error).toBeNull()
  const photoUrl = data?.[0]?.photo_url
  expect(photoUrl, 'Expected a board member linked to an image in the public board-photos bucket').toBeTruthy()

  const response = await fetch(photoUrl, { method: 'HEAD', signal: AbortSignal.timeout(5000) })
  expect(response.status).toBe(200)
  expect(response.headers.get('content-type')).toMatch(/^image\//)
})
