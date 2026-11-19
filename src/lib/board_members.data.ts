import { getSupabase } from './supabase'

export type BoardMember = {
  id: number
  name: string
  role: string
  bio: string
  photo_url: string
  created_at: string
}

export default async function getBoardMembers(signal: AbortSignal): Promise<BoardMember[]> {
  const { data, error } = await getSupabase()
    .from('board_members')
    .select('id, name, role, bio, photo_url, created_at')
    .order('id', { ascending: true })
    .abortSignal(signal)
    .overrideTypes<BoardMember[], { merge: false }>()

    console.log("Here is the fetched board_members: ", data);
  if (error) throw error
  return data ?? []
}
