'use client';

import { useState, type ReactNode } from 'react';

const bioLabels = { short: 'Default', long: 'Long' } as const;

type BioLength = keyof typeof bioLabels;

const bioLengths = Object.keys(bioLabels) as BioLength[];

interface BioProps {
  short: ReactNode;
  long: ReactNode;
}

export function Bio({ short, long }: BioProps) {
  const [length, setLength] = useState<BioLength>('short');

  return (
    <section className="bio" aria-label="Biography">
      <div className="bio-toggle">
        <span>Bio</span>
        <div className="bio-toggle-options">
          {bioLengths.map((option) => (
            <button
              key={option}
              type="button"
              aria-controls="bio-content"
              aria-pressed={length === option}
              onClick={() => setLength(option)}
            >
              {bioLabels[option]}
            </button>
          ))}
        </div>
      </div>
      <div id="bio-content" className="bio-content">
        {length === 'long' ? long : short}
      </div>
    </section>
  );
}
