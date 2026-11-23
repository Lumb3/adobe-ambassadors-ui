import { getSupabase } from './supabase'

export type Post = {
  id: number
  title: string
  body: string
  published_at: string
}

export default async function getPosts(): Promise<Post[]> {
  const { data, error } = await getSupabase()
    .from('posts')
    .select('id, title, body')
    .order('id', { ascending: true })
    .overrideTypes<Post[], { merge: false }>()
    
  if (error) throw error
  return data ?? []
}