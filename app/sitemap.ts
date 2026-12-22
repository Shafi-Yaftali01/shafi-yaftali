import type { MetadataRoute } from 'next';
import { siteUrl } from './site';
import { notes, posts } from './writing';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [...notes, ...posts].map(({ slug }) => new URL(`/${slug}`, siteUrl).href);
  return [siteUrl.href, ...pages.sort()].map((url) => ({ url }));
}
