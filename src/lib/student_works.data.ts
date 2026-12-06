import { getSupabase } from './supabase'

export type StudentWork = {
  id: number
  title: string
  creator_name: string
  description: string
  image_url: string
  project_url: string | null
  created_at: string
}

export default async function getStudentWorks(): Promise<StudentWork[]> {
  const { data, error } = await getSupabase()
    .from('student_works')
    .select('id, title, creator_name, description, image_url, project_url, created_at')
    .order('id', { ascending: true })
    .overrideTypes<StudentWork[], { merge: false }>()

  if (error) throw error
  return data ?? []
}