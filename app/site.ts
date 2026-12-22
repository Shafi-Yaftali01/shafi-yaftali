// Set SITE_URL at build time when deploying under a custom domain.
const url = new URL(process.env.SITE_URL || 'https://shafiyaftali.vercel.app');

if (
  !['https:', 'http:'].includes(url.protocol) ||
  url.username ||
  url.password ||
  url.pathname !== '/' ||
  url.search ||
  url.hash
) {
  throw new Error('SITE_URL must be an HTTP(S) origin without credentials or a path.');
}

export const siteUrl = url;

export const profiles = {
  linkedin: 'https://www.linkedin.com/in/shafiyaftali',
  github: 'https://github.com/Shafi-Yaftali01',
  x: 'https://x.com/ShafiYaftali01'
};
