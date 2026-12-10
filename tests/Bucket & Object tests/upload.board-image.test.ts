import { Buffer } from 'node:buffer'
import { randomUUID } from 'node:crypto'
import { expect, test } from 'vitest'
import { getSupabase } from '../../src/library/supabase'

const bucketName = 'board-photos'
const testImage = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAC0lEQVR4nGNgAAIAAAUAAXpeqz8AAAAASUVORK5CYII=',
  'base64',
) // A transparent 1×1 PNG.

test('board-photos denies anonymous uploads', async () => {
  const bucket = getSupabase().storage.from(bucketName)
  const path = `permission-test-${randomUUID()}.png`
  const { data, error } = await bucket.upload(path, testImage, {
    contentType: 'image/png',
    upsert: false,
  })

  if (!error) {
    const cleanup = await bucket.remove([path]).catch(() => null)
    const removed = cleanup?.data?.some((file) => file.name === path)
    const cleanupMessage = removed ? 'Test image removed.' : 'Check this path in Supabase Storage and remove the test image if present.'
    throw new Error(`Anonymous upload unexpectedly succeeded at ${bucketName}/${path}. ${cleanupMessage}`)
  }

  expect(data).toBeNull()
  // Storage can return a legacy numeric code or a named permission error.
  expect(['403', 'accessdenied', 'unauthorized'], error.message).toContain(error.statusCode?.toLowerCase())
});
