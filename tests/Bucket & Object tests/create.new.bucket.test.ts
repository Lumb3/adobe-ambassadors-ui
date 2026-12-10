import { StorageApiError } from "@supabase/supabase-js";
import { getSupabase } from '../../src/library/supabase'
import { expect, test } from 'vitest'

test('Creating a new bucket expect error', async () => {
    const { data, error } = await getSupabase()
        .storage
        .createBucket('testBucket', {
            public: false,
            allowedMimeTypes: ['image/png'],
            fileSizeLimit: 1024
        });
    console.log(data);
    console.log(error);
    expect(data).toBe(null);
    expect(error?.message).toBe("new row violates row-level security policy");
    expect(error?.statusCode).toBe("403");
    expect(error).toBeInstanceOf(StorageApiError);
});