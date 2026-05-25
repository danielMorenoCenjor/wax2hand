import Image from 'next/image';
import Link from 'next/link';
import type { Jacket } from '@/lib/types';
import { Condition } from './Condition';
import { VintedBadge } from './VintedBadge';
import { Placeholder } from './Placeholder';

const TONE_FALLBACK = '#3a4a2a';

export function ProductCard({ jacket, size = 'md' }: { jacket: Jacket; size?: 'sm' | 'md' | 'lg' }) {
  const h = size === 'sm' ? 320 : size === 'lg' ? 460 : 380;
  const cover = jacket.images[0];

  return (
    <Link href={`/jackets/${jacket.id}`} className="card">
      <div style={{ position: 'relative' }}>
        <div className="card-img" style={{ position: 'relative', height: h, overflow: 'hidden' }}>
          {cover ? (
            <Image
              src={cover}
              alt={jacket.title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              style={{ objectFit: 'cover' }}
            />
          ) : (
            <Placeholder height={h} tone={TONE_FALLBACK} dark label={jacket.title.toLowerCase()} />
          )}
        </div>
        {jacket.status === 'sold' && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(15,18,12,0.5)',
              color: 'var(--ivory)',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--display)',
                fontStyle: 'italic',
                fontSize: 24,
                border: '1px solid currentColor',
                padding: '8px 22px',
              }}
            >
              Re-homed
            </span>
          </div>
        )}
        <div style={{ position: 'absolute', top: 12, left: 12 }}>
          <span
            style={{
              background: 'var(--ivory)',
              color: 'var(--ink)',
              fontFamily: 'var(--nav)',
              fontSize: 9,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              padding: '4px 8px',
            }}
          >
            Lot {jacket.lot}
          </span>
        </div>
        <div className="card-overlay">
          <span className="eyebrow" style={{ letterSpacing: '0.18em', fontSize: 10 }}>
            Ver ficha →
          </span>
          {jacket.size && (
            <span className="mono" style={{ fontSize: 10, opacity: 0.8 }}>
              {jacket.size}
            </span>
          )}
        </div>
      </div>
      <div style={{ marginTop: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
          <div className="display italic" style={{ fontSize: 19, lineHeight: 1.2 }}>
            {jacket.name}
          </div>
          <div style={{ fontFamily: 'var(--body)', fontSize: 16, fontWeight: 500, whiteSpace: 'nowrap' }}>
            {jacket.currency}
            {jacket.price.toFixed(0)}
          </div>
        </div>
        <div className="eyebrow" style={{ marginTop: 5, opacity: 0.65, fontSize: 10 }}>
          {[jacket.brand, jacket.size].filter(Boolean).join(' · ')}
        </div>
        <div style={{ marginTop: 9, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Condition level={jacket.condition} />
          <VintedBadge compact />
        </div>
      </div>
    </Link>
  );
}
