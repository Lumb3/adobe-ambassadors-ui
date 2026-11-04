export type PreviewEvent = {
  id: string
  title: string
  category: string
  date: string
  time: string
  location: string
  isOnline: boolean
  description: string
  image: string
  theme: 'peach' | 'lilac' | 'green'
}

// Existing sample content from utah-creatives; these are not scheduled events.
export const previewEvents: PreviewEvent[] = [
  {
    id: 'express-your-ideas',
    title: 'Adobe Express: poster design workshop',
    category: 'Workshop',
    date: '2026-11-05',
    time: '4:00 PM – 5:30 PM MT',
    location: 'Marriott Library · Sample location',
    isOnline: false,
    description: 'Practice making a campus event poster in Adobe Express. Beginners are welcome.',
    image: '/images/workshop-design.svg',
    theme: 'peach',
  },
  {
    id: 'creative-coffee',
    title: 'Student creative meetup',
    category: 'Meetup',
    date: '2026-11-12',
    time: '3:00 PM – 4:00 PM MT',
    location: 'Student Union · Sample location',
    isOnline: false,
    description: 'Meet other students, share a current project, and discuss working together.',
    image: '/images/student-meetup.svg',
    theme: 'lilac',
  },
  {
    id: 'design-something-different',
    title: 'Student poster design challenge',
    category: 'Creative Challenge',
    date: '2026-11-19',
    time: '5:00 PM – 6:30 PM MT',
    location: 'Online · Sample event',
    isOnline: true,
    description: 'Use an Adobe tool to design a poster from a shared brief, then discuss your work.',
    image: '/images/poster-design-challenge.svg',
    theme: 'green',
  },
]

export const resourcePreviews = [
  {
    id: 'express',
    title: 'Adobe Express',
    description: 'Make posters, presentations, and social graphics.',
    theme: 'peach',
    tag: 'Design tools',
    href: '/resources?search=express',
  },
  {
    id: 'learn',
    title: 'Adobe Learn',
    description: 'Follow tutorials for Adobe tools at your own pace.',
    theme: 'lilac',
    tag: 'Tutorials',
    href: '/resources?search=learn',
  },
  {
    id: 'commons',
    title: 'Adobe Creative Commons',
    description: 'Find creative spaces and support at the U.',
    theme: 'green',
    tag: 'Campus support',
    href: '/resources?search=commons',
  },
] as const
