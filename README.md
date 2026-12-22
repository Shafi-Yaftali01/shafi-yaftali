# Shafi Yaftali

My personal website: bio, notes, and blog posts. Built with Next.js, React, MDX, and Tailwind CSS.

## Run locally

Use Node.js 24 or newer and the pnpm version pinned in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000).

## Edit content

- **Bio:** `app/page.tsx` (both the default and long versions).
- **Notes and blog posts:** each lives in `app/(writing)/<slug>/page.mdx` and is listed in `app/writing.ts`, which drives the homepage and the sitemap.
- **Social links:** `app/site.ts`.

To publish a post, create `app/(writing)/my-post/page.mdx` and add it to `posts` in `app/writing.ts`:

```mdx
export const metadata = {
  title: 'My post',
  description: 'What this post is about.'
};

# My post

<Byline date="2026-12" />

Write Markdown and JSX here.
```

## Deploy

Set `SITE_URL` to your public origin, such as `https://shafiyaftali.com`, before building. Canonical links, `robots.txt`, and `sitemap.xml` use it.

## Verify changes

```sh
pnpm lint
pnpm typecheck
pnpm build
pnpm exec playwright install chromium --only-shell
pnpm test
```
