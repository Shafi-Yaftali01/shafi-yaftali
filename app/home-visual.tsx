'use client';

import { useEffect, useRef } from 'react';

const wideScreenQuery = '(min-width: 1100px)';
const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

export function HomeVisual() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const wideScreen = window.matchMedia(wideScreenQuery);
    const reducedMotion = window.matchMedia(reducedMotionQuery);

    function syncPlayback() {
      if (!video) return;
      if (!wideScreen.matches || reducedMotion.matches) {
        video.pause();
        return;
      }
      video.muted = true;
      video.play().catch(() => {});
    }

    syncPlayback();
    wideScreen.addEventListener('change', syncPlayback);
    reducedMotion.addEventListener('change', syncPlayback);
    return () => {
      wideScreen.removeEventListener('change', syncPlayback);
      reducedMotion.removeEventListener('change', syncPlayback);
    };
  }, []);

  return (
    <aside className="home-visual">
      <div className="home-painting">
        <video
          ref={videoRef}
          src="/video/inspiration.mp4"
          poster="/video/inspiration-poster.jpg"
          aria-label="A hand-painted alpine meadow: a stone path winds through wildflowers toward green valleys and snow-capped peaks, my inspiration"
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
        />
      </div>
    </aside>
  );
}
