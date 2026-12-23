import type { Metadata } from 'next';
import Image from 'next/image';
import { Byline } from '../../byline';

export const metadata: Metadata = {
  title: 'A gift from Jordyn',
  description:
    'A hand-drawn Monkey D. Luffy from One Piece, a gift from my Samson Properties colleague Jordyn Kezele.'
};

const jordynLinks = [
  {
    label: 'Jordyn’s portfolio',
    host: 'jaosaben.myportfolio.com',
    href: 'https://jaosaben.myportfolio.com/'
  },
  {
    label: 'Jordyn on LinkedIn',
    host: 'linkedin.com/in/jordyn-kezele',
    href: 'https://www.linkedin.com/in/jordyn-kezele-411317199/'
  }
];

export default function GiftFromJordyn() {
  return (
    <>
      <h1>A gift from Jordyn</h1>
      <Byline />

      <figure className="gift-frame">
        <Sparkle className="gift-sparkle gift-sparkle-a" />
        <Sparkle className="gift-sparkle gift-sparkle-b" />
        <div className="gift-print">
          <span className="gift-tape gift-tape-left" aria-hidden="true" />
          <span className="gift-tape gift-tape-right" aria-hidden="true" />
          <Image
            src="/memorizes/luffy-gift-jordyn.jpeg"
            alt="A hand-drawn, hand-painted portrait of Monkey D. Luffy from One Piece: a grinning boy in a straw hat with a red band and an open red vest, hands pressed together, with sparkles around him. The caption reads, “If you don’t take risks, you can’t create a future!”"
            width={3517}
            height={5324}
            sizes="(min-width: 640px) 420px, 85vw"
            quality={85}
            priority
            className="gift-image"
          />
        </div>
        <figcaption className="gift-caption">
          <span className="gift-caption-title">Monkey D. Luffy</span>
          <span>Ink and paint on paper, a gift from Jordyn Kezele</span>
        </figcaption>
      </figure>

      <p>
        Jordyn is a colleague of mine at Samson Properties. She gave me this portrait of Monkey D.
        Luffy, my favorite character from the One Piece series, and it made my week.
      </p>
      <p>
        The line along the bottom is his: “If you don’t take risks, you can’t create a future!” I try to
        work that way, whether it’s shipping a new platform, starting an agency, or stepping into the
        ring. Thanks, Jordyn.
      </p>

      <h2>More from Jordyn</h2>
      <div className="blog-list">
        {jordynLinks.map(({ label, host, href }) => (
          <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="blog-row">
            <span>{label}</span>
            <span className="gift-host">{host}</span>
          </a>
        ))}
      </div>
    </>
  );
}

function Sparkle({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 48 64" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M24 2C26 22 30 30 46 32C30 34 26 42 24 62C22 42 18 34 2 32C18 30 22 22 24 2Z"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
