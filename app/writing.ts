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
  { slug: 'projects', title: 'Projects' },
  { slug: 'stack', title: 'My stack' },
  { slug: 'education', title: 'Education' },
  { slug: 'certifications', title: 'Certifications' },
  { slug: 'teaching', title: 'Teaching and mentoring' }
];

export const posts: Post[] = [
  { slug: 'samson-university', title: 'Building Samson University', date: '2026-12' },
  {
    slug: 'real-estate-platforms',
    title: 'Building real estate platforms with Next.js and Supabase',
    date: '2026-12'
  },
  { slug: 'fast-front-ends', title: 'Making React front-ends feel fast', date: '2026-12' }
];

export function formatMonth(date: string) {
  const [year, month] = date.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1)).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC'
  });
}
