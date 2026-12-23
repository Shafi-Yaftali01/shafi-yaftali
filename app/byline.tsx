import Image from 'next/image';
import Link from 'next/link';
import { blogPostingJsonLd, serializeJsonLd } from './structured-data';
import { formatMonth, posts } from './writing';

export function Byline({ slug }: { slug?: string }) {
  const post = slug ? posts.find((candidate) => candidate.slug === slug) : undefined;
  if (slug && !post) throw new Error(`No post with slug "${slug}" in app/writing.ts.`);

  return (
    <>
      {post ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(blogPostingJsonLd(post)) }}
        />
      ) : null}
      <Link href="/" className="byline">
        <Image src="/shafi-yaftali.png" alt="" width={20} height={20} className="byline-avatar" />
        <span className="byline-details">
          {post ? (
            <>
              <time dateTime={post.date}>{formatMonth(post.date)}</time>
              <span aria-hidden="true">·</span>
            </>
          ) : null}
          <span>Shafi Yaftali</span>
        </span>
      </Link>
    </>
  );
}
