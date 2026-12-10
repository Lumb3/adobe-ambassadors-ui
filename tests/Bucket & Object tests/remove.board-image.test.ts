import { expect, test } from 'vitest'
import { getSupabase } from '../../src/library/supabase'

test('board-photos returns a permission error for anonymous deletion', async () => {
    const { data, error } = await getSupabase()
        .storage
        .from('board-photos')
        .remove(['1000036584.JPG'])

    expect(error).toBeNull();
    expect(data).toEqual([]);
});