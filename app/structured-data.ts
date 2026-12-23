import { profiles, siteUrl } from './site';

const personId = new URL('/#person', siteUrl).href;

export function serializeJsonLd(data: object) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export const profileJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfilePage',
      url: siteUrl.href,
      name: 'Shafi Yaftali',
      mainEntity: { '@id': personId }
    },
    {
      '@type': 'Person',
      '@id': personId,
      name: 'Shafi Yaftali',
      url: siteUrl.href,
      image: new URL('/shafi-yaftali.png', siteUrl).href,
      jobTitle: 'Full-Stack Software Engineer',
      description:
        'Full-stack software engineer in the Washington, DC area and founder of Coko Agency, Shiveh Agency, and the ListatShiveh business directory.',
      worksFor: {
        '@type': 'Organization',
        name: 'Samson Properties',
        url: 'https://samsonproperties.net'
      },
      address: { '@type': 'PostalAddress', addressRegion: 'VA', addressCountry: 'US' },
      knowsAbout: [
        'Next.js',
        'React',
        'React Native',
        'Expo',
        'TypeScript',
        'Node.js',
        'Supabase',
        'MongoDB',
        'WordPress',
        'Search engine optimization',
        'Digital marketing'
      ],
      sameAs: [profiles.linkedin, profiles.github, profiles.x]
    },
    {
      '@type': 'Organization',
      name: 'Coko Agency',
      url: 'https://cokoagency.com',
      foundingDate: '2025',
      founder: { '@id': personId }
    },
    {
      '@type': 'Organization',
      name: 'Shiveh Agency',
      url: 'https://shivehagency.com',
      foundingDate: '2024',
      founder: { '@id': personId }
    },
    {
      '@type': 'Organization',
      name: 'ListatShiveh',
      url: 'https://listatshiveh.com',
      foundingDate: '2021',
      founder: { '@id': personId }
    }
  ]
};

export function blogPostingJsonLd({ slug, title, date }: { slug: string; title: string; date: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    url: new URL(`/${slug}`, siteUrl).href,
    datePublished: date,
    author: { '@type': 'Person', '@id': personId, name: 'Shafi Yaftali', url: siteUrl.href }
  };
}
