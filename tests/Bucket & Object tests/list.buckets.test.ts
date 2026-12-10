import { getSupabase } from '../../src/library/supabase'
import { expect, test } from 'vitest'

test('list buckets expect null', async () => {
    const { data, error } = await getSupabase()
        .storage
        .listBuckets();

    expect(data).toEqual([]); // no select policy for the bucket return null
    expect(error).toBe(null);
});

test('list all the files and folders within a path of the bucket expect null', async () => {
    const { data, error } = await getSupabase()
        .storage
        .from('board-members')
        .list('folder', {
            limit: 100,
            offset: 0,
            sortBy: { column: 'name', order: 'asc' },
        });
    expect(data).toEqual([]);
    expect(error).toBe(null);
});