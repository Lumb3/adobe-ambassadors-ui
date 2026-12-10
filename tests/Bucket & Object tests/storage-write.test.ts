import { Buffer } from 'node:buffer'
import { randomUUID } from 'node:crypto'
import { createClient, StorageApiError } from '@supabase/supabase-js'
import { afterEach, beforeAll, describe, expect, test } from 'vitest'

const url = process.env.SUPABASE_TEST_URL
const publishableKey = process.env.SUPABASE_TEST_PUBLISHABLE_KEY
const secretKey = process.env.SUPABASE_TEST_SECRET_KEY
const testConfigured = Boolean(url || publishableKey || secretKey)
const bucketName = 'board-photos'

const original = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAC0lEQVR4nGNgAAIAAAUAAXpeqz8AAAAASUVORK5CYII=',
  'base64',
)
const replacement = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGMw3/vsPwAF4wLa+slk4wAAAABJRU5ErkJggg==',
  'base64',
)

function expectDenied({ data, error }: { data: unknown; error: unknown }, hidesExistingObject = false) {
  expect(data).toBeNull()
  expect(error).toBeInstanceOf(StorageApiError)
  if (!(error instanceof StorageApiError)) throw error
  const allowed = ['403', 'accessdenied', 'unauthorized']
  if (hidesExistingObject) allowed.push('404', 'not_found', 'notfound', 'nosuchkey')
  expect(allowed, error.message).toContain(error.statusCode?.toLowerCase())
}

describe.skipIf(!testConfigured)('Storage write permissions in the test project', () => {
  let admin: ReturnType<typeof createClient>
  let anon: ReturnType<typeof createClient>
  let fixturePath: string | undefined

  beforeAll(async () => {
    if (!url || !publishableKey || !secretKey || publishableKey === secretKey) {
      throw new Error('Set SUPABASE_TEST_URL and distinct SUPABASE_TEST_PUBLISHABLE_KEY and SUPABASE_TEST_SECRET_KEY values.')
    }
    if (publishableKey.startsWith('sb_secret_')) {
      throw new Error('SUPABASE_TEST_PUBLISHABLE_KEY must use the test project’s anonymous key.')
    }
    const auth = { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
    admin = createClient(url, secretKey, { auth })
    anon = createClient(url, publishableKey, { auth })

    const { data, error } = await admin.storage.getBucket(bucketName)
    expect(error).toBeNull()
    expect(data).toMatchObject({ public: true })
  })

  afterEach(async () => {
    if (!fixturePath) return

    const path = fixturePath
    fixturePath = undefined
    const { error } = await admin.storage.from(bucketName).remove([path])
    expect(error, `Could not clean up ${bucketName}/${path}`).toBeNull()
  })

  async function seedPhoto() {
    const path = `permission-test-${randomUUID()}.png`
    fixturePath = path
    const { error } = await admin.storage.from(bucketName).upload(path, original, { contentType: 'image/png' })
    expect(error).toBeNull()
    return path
  }

  async function readPhoto(path: string) {
    const { data: { publicUrl } } = anon.storage.from(bucketName).getPublicUrl(path)
    const url = new URL(publicUrl)
    url.searchParams.set('cacheNonce', randomUUID())
    const response = await fetch(url, { signal: AbortSignal.timeout(5000) })
    expect(response.status, `Could not read ${bucketName}/${path}`).toBe(200)
    return Buffer.from(await response.arrayBuffer())
  }

  test('anonymous clients cannot create a bucket', async () => {
    const name = `permission-test-${randomUUID()}`
    const result = await anon.storage.createBucket(name, { public: false })
    try {
      expectDenied(result)
    } finally {
      if (result.data) {
        const { error } = await admin.storage.deleteBucket(name)
        expect(error, `Could not clean up bucket ${name}`).toBeNull()
      }
    }
  })

  test('anonymous clients cannot upload a new object', async () => {
    fixturePath = `permission-test-${randomUUID()}.png`
    const result = await anon.storage.from(bucketName).upload(fixturePath, original, {
      contentType: 'image/png',
      upsert: false,
    })
    expectDenied(result)
  })

  test.each(['update', 'upsert'] as const)('anonymous clients cannot %s a seeded object', async (operation) => {
    const path = await seedPhoto()
    const bucket = anon.storage.from(bucketName)
    const options = { contentType: 'image/png' }
    expect(await readPhoto(path)).toEqual(original)

    const result = operation === 'update'
      ? await bucket.update(path, replacement, options)
      : await bucket.upload(path, replacement, { ...options, upsert: true })

    expectDenied(result, true)
    expect(await readPhoto(path)).toEqual(original)
  }, 15000)

  test('anonymous clients cannot delete a seeded object', async () => {
    const path = await seedPhoto()
    expect(await readPhoto(path)).toEqual(original)

    const result = await anon.storage.from(bucketName).remove([path])
    if (result.error) expectDenied(result, true)
    else expect(result.data).toEqual([])

    expect(await readPhoto(path)).toEqual(original)
  }, 15000)
})
