import { getConfiguredSupabase } from './library/supabase'

export const links = {
  application: 'https://airtable.com/app2hrafmAxA4UqS1/pagf5MvQNrQPrPdCs/form',
  promotion: 'https://docs.google.com/forms/d/e/1FAIpQLSelzFKUNNeiM1E8O-noQHDR_KPyCGBOoNzMC1SpJ-JXUKthfw/viewform',
  feedback: 'https://docs.google.com/forms/d/e/1FAIpQLSeYWJnaCX4dcdy8x1UOs00Jn5R7rZS_s4E9E5BeUUwGqyk4Mg/viewform',
  instagram: 'https://www.instagram.com/adobe.uofu/',
}

export const contactEmail = 'adobe_ambassadors@utah.edu'

const creativeCommons = {
  name: 'Adobe Creative Commons',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Adobe+Creative+Commons+University+of+Utah',
}

export const events = [
  {
    id: 'poster-lab', date: '2027-01-21', status: 'upcoming',
    startTime: '17:00', endTime: '18:30',
    title: 'Poster Lab', category: 'Design workshop',
    description: 'Bring an idea for a flyer and build a first draft in Adobe Express. We’ll work through layout, type, and color together.',
    location: creativeCommons,
    registrationUrl: 'https://example.com/?registration=poster-lab',
  },
  {
    id: 'photo-editing', date: '2027-02-04', status: 'upcoming',
    startTime: '16:30', endTime: '18:00',
    title: 'Photo Editing Basics', category: 'Editing workshop',
    description: 'Bring three photos and try a simple Lightroom workflow for cropping, light, and color.',
    location: creativeCommons,
    registrationUrl: 'https://example.com/?registration=photo-editing',
  },
  {
    id: 'open-studio', date: '2027-02-18', status: 'upcoming',
    startTime: '17:00', endTime: '19:00',
    title: 'Open Studio', category: 'Community meetup',
    description: 'Bring a work in progress or an idea you want to try. Swap feedback with other students and spend time making together.',
    location: creativeCommons,
    registrationUrl: 'https://example.com/?registration=open-studio',
  },
  {
    id: 'zine-night', date: '2026-11-19', status: 'past',
    startTime: '17:30', endTime: '19:00',
    title: 'One-Sheet Zine Night', category: 'Print workshop',
    description: 'A fold-and-print session for making a tiny publication from a single sheet of paper.',
    location: creativeCommons,
  },
  {
    id: 'intro-motion', date: '2026-10-22', status: 'past',
    startTime: '16:00', endTime: '17:30',
    title: 'First Steps in Motion', category: 'Motion workshop',
    description: 'An introduction to keyframes and timing through a short animated title in After Effects.',
    location: creativeCommons,
  },
]

export const resources = [
  {
    id: 'commons',
    title: 'Adobe Creative Commons',
    description: 'Find the University of Utah’s campus Adobe space and student support.',
    image: '/assets/images/adobe-creative-commons-crop.jpg',
    width: 704,
    height: 1200,
    alt: 'The Creative Commons sign and red Adobe logo on a yellow wall',
    href: 'https://digitallearning.utah.edu/adobe/',
  },
  {
    id: 'express',
    title: 'Adobe Express for students',
    description: 'Start a poster, presentation, or social graphic with free student tools.',
    href: 'https://www.adobe.com/express/learn/students?sdid=7WQ45TZ5&mv=social&_branch_match_id=1646349286975075717&_branch_referrer=H4sIAAAAAAAAA8soKSkottLXT0zJT0otLkgsyi7ILy7RSywo0MvJzMvWTy6McrQw8Kr080myrytKTUstKsrMS49PKsovL04tsnXOKMrPTQUA6NmF%2BEUAAAA%3D',
  },
  {
    id: 'tutorials',
    title: 'Adobe Creative Cloud tutorials',
    description: 'Follow step-by-step lessons in design, photo editing, video, and more.',
    href: 'https://creativecloud.adobe.com/learn',
  },
]

const sampleBoard = [
  { id: 'president', name: 'Maya Chen', major: 'Graphic Design', role: 'President', photo: null },
  { id: 'events', name: 'Jordan Reyes', major: 'Film & Media Arts', role: 'Events Lead', photo: null },
  { id: 'community', name: 'Samira Patel', major: 'Communication', role: 'Community Lead', photo: null },
  { id: 'resources', name: 'Eli Thompson', major: 'Computer Science', role: 'Resources Lead', photo: null },
]

export async function getBoardMembers(signal) {
  const supabase = getConfiguredSupabase()
  if (!supabase) return sampleBoard

  // Keep bigint IDs exact when using them as React keys.
  const { data, error } = await supabase
    .from('board_members')
    .select('id::text, name, role, major, photo:photo_url')
    .order('id')
    .abortSignal(signal)

  if (error) throw error
  return data
}
