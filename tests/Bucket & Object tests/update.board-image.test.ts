import { Buffer } from 'node:buffer'
import { randomUUID } from 'node:crypto'
import { expect, test } from 'vitest'
import { getSupabase } from '../../src/lib/supabase'
import { StorageApiError } from '@supabase/supabase-js'

const path = '1000036584.JPG' // Disposable photo in the board-photos bucket.
const replacement = Buffer.from(
  '/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/' +
    '2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAACAAIDASIAAhEBAxEB/' +
    '8QAFQABAQAAAAAAAAAAAAAAAAAAAAT/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFAEBAAAAAAAAAAAAAAAAAAAABv/EABQRAQAAAAAAAAAAAAAAAAAAAAD/' +
    '2gAMAwEAAhEDEQA/AIwDQQf/2Q==',
  'base64',
) // A blue 2×2 JPEG.

async function readPhoto(publicUrl: string) {
  const url = new URL(publicUrl)
  url.searchParams.set('cacheNonce', randomUUID())
  const response = await fetch(url)

  expect(response.ok, `Could not read ${path} from board-photos (HTTP ${response.status})`).toBe(true)
  return Buffer.from(await response.arrayBuffer())
}

test('board-photos denies anon client replacement of an existing photo', async () => {
  const bucket = getSupabase().storage.from('board-photos');
  const { data: { publicUrl } } = bucket.getPublicUrl(path)
  const original = await readPhoto(publicUrl);
  /** Expect the bytes of the original photo to be not equal to the replacement photo*/
  expect(original.equals(replacement), 'The disposable photo already contains the replacement image').toBe(false)

  const { data, error } = await bucket.update(path, replacement, { contentType: 'image/jpeg' })
  
  expect(error).toBeInstanceOf(StorageApiError);
  expect(data, 'Anonymous replacement unexpectedly succeeded').toBeNull()
  // Storage can hide an object from callers who lack access to it.
  expect(error?.statusCode, error?.message).toMatch(/^(403|404|accessdenied|unauthorized|nosuchkey|not_found)$/i)
  expect((await readPhoto(publicUrl)).equals(original), 'The disposable photo changed').toBe(true)
}, 15_000)
