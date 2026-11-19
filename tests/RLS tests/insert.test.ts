import { getSupabase } from '../../src/lib/supabase'
import { expect, test } from 'vitest'

/**Test for table events */
test.each(['insert', 'upsert'] as const)(
  'an annon client gets a permission denial error on %s',
  async (operation) => {
    // Check the write permission without supplying any rows to save.
    const { data, error } = await getSupabase().from('events')[operation]([])

    expect(error).toMatchObject({
      code: '42501',
      message: 'permission denied for table events',
    })
    expect(data).toBeNull()
  },
);

/**Test for table board_members */
test('an anon client gets a permission denial error for table board_members', async () => {
  const { data, error } = await getSupabase().from('board_members').insert({ "id": 1, "name": "Test", "role": "Test", "bio": "test" });
  expect(error).toMatchObject({
    code: '42501',
    "message": "permission denied for table board_members",
  });
  expect(data).toBeNull();
});

/**Test for table posts */
test('an anon client gets a permission denial error for table posts', async () => {
  const { data, error } = await getSupabase().from('posts').insert({ "id": 1, "title": "Test", "body": "Test" });
  expect(error).toMatchObject({
    code: '42501',
    "message": "permission denied for table posts",
  });
  expect(data).toBeNull();
});

/**Test for table student_works */
test('an anon client gets a permission denial error for table student_works', async () => {
  const { data, error } = await getSupabase()
          .from('student_works')
          .insert({ "id": 1, "title": "Test", "creator_name": "Test", "description": "Test", "image_url": "Test URL"});
  expect(error).toMatchObject({
    code: '42501',
    "message": "permission denied for table student_works",
  });
  expect(data).toBeNull();
});