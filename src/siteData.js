export const links = {
  application: 'https://airtable.com/app2hrafmAxA4UqS1/pagf5MvQNrQPrPdCs/form',
  promotion: 'https://docs.google.com/forms/d/e/1FAIpQLSelzFKUNNeiM1E8O-noQHDR_KPyCGBOoNzMC1SpJ-JXUKthfw/viewform',
  feedback: 'https://docs.google.com/forms/d/e/1FAIpQLSeYWJnaCX4dcdy8x1UOs00Jn5R7rZS_s4E9E5BeUUwGqyk4Mg/viewform',
  instagram: 'https://www.instagram.com/adobe.uofu/',
}

export const contactEmail = 'adobe_ambassadors@utah.edu'

export const events = [
  {
    id: 'poster-lab', date: '2027-01-21', status: 'upcoming',
    title: 'Poster Lab', category: 'Design workshop',
    description: 'Bring an idea for a flyer and build a first draft in Adobe Express. We’ll work through layout, type, and color together.',
  },
  {
    id: 'photo-editing', date: '2027-02-04', status: 'upcoming',
    title: 'Photo Editing Basics', category: 'Editing workshop',
    description: 'Bring three photos and try a simple Lightroom workflow for cropping, light, and color.',
  },
  {
    id: 'open-studio', date: '2027-02-18', status: 'upcoming',
    title: 'Open Studio', category: 'Community meetup',
    description: 'Bring a work in progress or an idea you want to try. Swap feedback with other students and spend time making together.',
  },
  {
    id: 'zine-night', date: '2026-11-19', status: 'past',
    title: 'One-Sheet Zine Night', category: 'Print workshop',
    description: 'A fold-and-print session for making a tiny publication from a single sheet of paper.',
  },
  {
    id: 'intro-motion', date: '2026-10-22', status: 'past',
    title: 'First Steps in Motion', category: 'Motion workshop',
    description: 'An introduction to keyframes and timing through a short animated title in After Effects.',
  },
]

export const projects = [
  {
    id: 'holiday-card-designs',
    featured: true,
    title: 'Holiday card designs',
    medium: 'Print design',
    description: 'A set of illustrated holiday cards from the Adobe Express workshop.',
    image: '/assets/images/about-workshop-prints.webp',
    srcSet: '/assets/images/about-workshop-prints-small.webp 720w, /assets/images/about-workshop-prints.webp 1440w',
    alt: 'Four illustrated holiday cards arranged on a red background',
    width: 1440, height: 960, source: 'client',
  },
  {
    id: 'holiday-workshop-poster',
    title: 'Holiday workshop poster',
    medium: 'Poster design',
    description: 'A red-and-cream poster made to invite students to the card workshop.',
    image: '/assets/images/holiday-workshop-poster.jpg',
    alt: 'Red and cream Adobe Ambassadors poster for the holiday card workshop',
    width: 721, height: 900, source: 'client',
  },
  {
    id: 'field-notes',
    title: 'Field Notes from the Wasatch',
    medium: 'Sample zine',
    description: 'A pocket-size zine that turns foothill contours and trail notes into a two-color print.',
    image: '/images/wasatch-zine.jpg',
    srcSet: '/images/wasatch-zine-small.jpg 768w, /images/wasatch-zine.jpg 1280w',
    alt: 'A two-color zine with mountain contours and a loose print on a red table',
    width: 1280, height: 853, source: 'generated',
  },
]

export const updates = [
  { title: 'Zine night recap', description: 'Our sample recap follows a one-sheet zine from sketch to folds and finished print.' },
  { title: 'Open Studio signups', description: 'The sample schedule now includes a meetup for works in progress.' },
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

export const board = [
  { id: 'president', name: 'Maya Chen', major: 'Graphic Design', role: 'President', photo: null },
  { id: 'events', name: 'Jordan Reyes', major: 'Film & Media Arts', role: 'Events Lead', photo: null },
  { id: 'community', name: 'Samira Patel', major: 'Communication', role: 'Community Lead', photo: null },
  { id: 'resources', name: 'Eli Thompson', major: 'Computer Science', role: 'Resources Lead', photo: null },
]
