import Image from 'next/image';
import Link from 'next/link';
import { formatMonth } from './writing';

export function Byline({ date }: { date?: string }) {
  return (
    <Link href="/" className="byline">
      <Image src="/shafi-yaftali.png" alt="" width={20} height={20} className="byline-avatar" />
      <span className="byline-details">
        {date ? (
          <>
            <time dateTime={date}>{formatMonth(date)}</time>
            <span aria-hidden="true">·</span>
          </>
        ) : null}
        <span>Shafi Yaftali</span>
      </span>
    </Link>
  );
}
