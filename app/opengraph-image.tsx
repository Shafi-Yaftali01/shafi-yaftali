import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const alt = 'Shafi Yaftali, full-stack software engineer and founder';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const portrait = await readFile(join(process.cwd(), 'public/shafi-yaftali.png'));
const portraitSrc = `data:image/png;base64,${portrait.toString('base64')}`;

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 64,
          width: '100%',
          height: '100%',
          padding: 96,
          background: '#1b1a19',
          color: '#f4f1eb'
        }}
      >
        {/* oxlint-disable-next-line next/no-img-element -- ImageResponse renders plain img elements, not next/image. */}
        <img src={portraitSrc} alt="" width={280} height={280} style={{ borderRadius: 9999 }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -2 }}>Shafi Yaftali</div>
          <div style={{ fontSize: 38, color: '#e8e5df' }}>Full-stack software engineer and founder</div>
          <div style={{ fontSize: 28, color: '#aaa59e' }}>
            Next.js · React · React Native · Supabase · SEO
          </div>
        </div>
      </div>
    ),
    size
  );
}
