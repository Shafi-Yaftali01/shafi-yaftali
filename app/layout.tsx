import './globals.css';
import type { Metadata } from 'next';
import { ViewTransition } from 'react';
import { Analytics } from '@vercel/analytics/next';
import { profiles, siteUrl } from './site';

export const metadata: Metadata = {
  metadataBase: siteUrl,
  alternates: { canonical: './' },
  title: {
    default: 'Shafi Yaftali | Full-stack software engineer and founder',
    template: '%s | Shafi Yaftali'
  },
  description:
    'Full-stack software engineer in the Washington, DC area and founder of Coko Agency. I build fast, scalable web and mobile apps with Next.js, React, and Supabase.',
  authors: [{ name: 'Shafi Yaftali', url: siteUrl }],
  creator: 'Shafi Yaftali',
  openGraph: {
    type: 'website',
    siteName: 'Shafi Yaftali',
    locale: 'en_US'
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@ShafiYaftali01'
  }
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en">
      <body>
        <ViewTransition>
          <main className="site-shell">{children}</main>
        </ViewTransition>
        <Footer />
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  );
}

const links = [
  { name: 'linkedin', url: profiles.linkedin },
  { name: 'github', url: profiles.github },
  { name: 'x', url: profiles.x }
];

function Footer() {
  return (
    <footer className="site-footer">
      {links.map(({ name, url }) => (
        <a key={url} href={url} target="_blank" rel="noopener noreferrer">
          {name}
        </a>
      ))}
    </footer>
  );
}
