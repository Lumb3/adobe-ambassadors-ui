import { getSupabase } from "../../src/lib/supabase";
import { expect, test } from 'vitest'

test('list buckets require SELECT policy on buckets expect null', async () => {
    const { data, error } = await getSupabase()
        .storage
        .listBuckets();
   
    expect(data).toEqual([]); // no select policy for the bucket return null
    expect(error).toBe(null);
});