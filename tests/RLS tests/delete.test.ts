import { getSupabase } from '../../src/lib/supabase'
import { expect, test } from 'vitest'

const expectedStatusCode = "42501";

test('delete the title row expect an error', async () => {
    const {data, error} = await getSupabase()
        .from('events')
        .delete()
        .eq('id', 'creative-coffee')

    console.log("data: ", data);
    console.log("error", error);
    expect(data).toBeNull()
    expect(error?.code).toEqual(expectedStatusCode);
});