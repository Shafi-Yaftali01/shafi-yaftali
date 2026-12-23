export interface Note {
  slug: string;
  title: string;
}

export interface Post extends Note {
  // YYYY-MM
  date: string;
}

export const notes: Note[] = [
  { slug: 'experience', title: 'Experience' },
  { slug: 'ventures', title: 'Ventures' },
  { slug: 'projects', title: 'Projects' },
  { slug: 'stack', title: 'My stack' },
  { slug: 'education', title: 'Education' },
  { slug: 'certifications', title: 'Certifications' },
  { slug: 'teaching', title: 'Teaching and mentoring' },
  { slug: 'outside-of-work', title: 'Outside of work' },
  { slug: 'gift-from-jordyn', title: 'A gift from Jordyn' }
];

// Listed oldest to newest.
export const posts: Post[] = [
  {
    slug: 'listatshiveh',
    title: 'Building ListatShiveh, a halal business directory for the DMV',
    date: '2021-09'
  },
  { slug: 'fast-front-ends', title: 'Making React front-ends feel fast', date: '2024-03' },
  { slug: 'shiveh-agency', title: 'From a directory to an agency: founding Shiveh', date: '2024-10' },
  { slug: 'coko-agency', title: 'Founding Coko Agency', date: '2025-06' },
  {
    slug: 'real-estate-platforms',
    title: 'Building real estate platforms with Next.js and Supabase',
    date: '2025-11'
  },
  { slug: 'samson-university', title: 'Building Samson University', date: '2026-03' },
  {
    slug: 'women-aid-afghanistan',
    title: 'Building a donation website for Women Aid Afghanistan',
    date: '2026-06'
  }
];

export function formatMonth(date: string) {
  const [year, month] = date.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1)).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC'
  });
}
