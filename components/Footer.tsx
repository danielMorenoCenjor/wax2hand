import Link from 'next/link';
import { Wordmark } from './Wordmark';
import { VintedBadge } from './VintedBadge';

const COLS: [string, [string, string?][]][] = [
  ['Archivo', [['Todo el catálogo', '/jackets']]],
  ['Atelier', [['Re-encerado', '/atelier'], ['Reparaciones', '/atelier']]],
  ['Casa', [['Sobre nosotros', '/about'], ['Cómo funciona', '/about']]],
  ['Vinted', [['Cómo compras', 'https://www.vinted.es/help'], ['Buyer Protection', 'https://www.vinted.es/help']]],
];

export function Footer() {
  return (
    <footer style={{ background: 'var(--deep)', color: 'var(--ivory)', padding: '70px 56px 36px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 50, marginBottom: 50, flexWrap: 'wrap' }}>
        <div style={{ flex: '1.2 1 280px', minWidth: 240 }}>
          <Wordmark color="var(--ivory)" size={22} tracking={0.38} />
          <p
            style={{
              fontFamily: 'var(--display)',
              fontStyle: 'italic',
              fontSize: 15,
              lineHeight: 1.5,
              marginTop: 16,
              opacity: 0.8,
              maxWidth: 320,
            }}
          >
            &ldquo;A waxed jacket isn&rsquo;t bought, it&rsquo;s inherited.&rdquo;
            <br />
            <span
              style={{
                fontFamily: 'var(--nav)',
                fontStyle: 'normal',
                fontSize: 10.5,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                opacity: 0.7,
              }}
            >
              — Estate sale, Wensleydale, 1994
            </span>
          </p>
          <div style={{ marginTop: 20 }}>
            <VintedBadge inverse compact />
          </div>
        </div>
        {COLS.map(([h, items]) => (
          <div key={h} style={{ flex: '1 1 140px', minWidth: 140 }}>
            <div className="eyebrow" style={{ marginBottom: 14, opacity: 0.7 }}>
              {h}
            </div>
            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: 9,
                fontSize: 13.5,
                opacity: 0.88,
              }}
            >
              {items.map(([label, href]) => (
                <li key={label}>
                  {href && href.startsWith('http') ? (
                    <a href={href} target="_blank" rel="noopener noreferrer">
                      {label}
                    </a>
                  ) : (
                    <Link href={href || '#'}>{label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: '1px solid rgba(255,255,255,0.18)',
          paddingTop: 22,
          fontFamily: 'var(--nav)',
          fontSize: 10.5,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          opacity: 0.7,
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <span>© MMXXVI wax2hand · curated in Madrid</span>
        <span>Privacidad · Vinted T&amp;Cs</span>
      </div>
    </footer>
  );
}
