'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Placeholder } from './Placeholder';

export function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const [idx, setIdx] = useState(0);
  const has = images.length > 0;
  const current = images[idx];

  return (
    <div>
      <div style={{ position: 'relative', aspectRatio: '3 / 4', background: '#1f2a1c' }}>
        {has ? (
          <Image src={current} alt={alt} fill sizes="(max-width: 768px) 100vw, 60vw" style={{ objectFit: 'cover' }} priority />
        ) : (
          <Placeholder height="100%" tone="#3a4a2a" dark label={alt.toLowerCase()} />
        )}

        {images.length > 1 && (
          <>
            <button
              onClick={() => setIdx((idx - 1 + images.length) % images.length)}
              aria-label="Previous image"
              style={{
                position: 'absolute',
                left: 18,
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'rgba(0,0,0,0.25)',
                color: 'var(--ivory)',
                width: 40,
                height: 40,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 999,
                fontSize: 20,
              }}
            >
              ‹
            </button>
            <button
              onClick={() => setIdx((idx + 1) % images.length)}
              aria-label="Next image"
              style={{
                position: 'absolute',
                right: 18,
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'rgba(0,0,0,0.25)',
                color: 'var(--ivory)',
                width: 40,
                height: 40,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 999,
                fontSize: 20,
              }}
            >
              ›
            </button>

            <div
              style={{
                position: 'absolute',
                bottom: 18,
                right: 18,
                color: 'var(--ivory)',
                fontFamily: 'var(--mono)',
                fontSize: 11,
                letterSpacing: '0.18em',
                background: 'rgba(0,0,0,0.35)',
                padding: '4px 10px',
              }}
            >
              {idx + 1} / {images.length}
            </div>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(images.length, 8)}, 1fr)`, gap: 8, marginTop: 12 }}>
          {images.slice(0, 8).map((src, i) => (
            <button
              key={src + i}
              onClick={() => setIdx(i)}
              aria-label={`Thumbnail ${i + 1}`}
              style={{
                position: 'relative',
                aspectRatio: '1 / 1',
                border: i === idx ? '1.5px solid var(--deep)' : '1px solid transparent',
                padding: 0,
                overflow: 'hidden',
              }}
            >
              <Image src={src} alt={`${alt} ${i + 1}`} fill sizes="120px" style={{ objectFit: 'cover' }} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
