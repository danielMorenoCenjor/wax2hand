'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Wordmark } from './Wordmark';
import { Icon } from './Icon';

const NAV: { label: string; href: string; match: (p: string) => boolean }[] = [
  { label: 'archivo', href: '/jackets', match: (p) => p.startsWith('/jackets') },
  { label: 'el oficio', href: '/atelier', match: (p) => p.startsWith('/atelier') },
  { label: 'cómo funciona', href: '/about', match: (p) => p.startsWith('/about') },
];

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === '/';

  return (
    <header
      style={{
        padding: '22px 56px 16px',
        borderBottom: '1px solid var(--line)',
        background: 'var(--ivory)',
        position: 'sticky',
        top: 0,
        zIndex: 30,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: isHome ? 16 : 0,
        }}
      >
        <nav style={{ display: 'flex', gap: 28 }}>
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={'nav-link eyebrow' + (n.match(pathname) ? ' is-active' : '')}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        {!isHome && (
          <Link href="/" className="nav-link">
            <Wordmark color="var(--deep)" size={18} tracking={0.36} />
          </Link>
        )}

        <div style={{ display: 'flex', gap: 22, alignItems: 'center', color: 'var(--deep)' }}>
          <Link href="/jackets" title="Buscar">
            <Icon.search />
          </Link>
          <a
            href="https://www.vinted.es"
            target="_blank"
            rel="noopener noreferrer"
            title="Ir a Vinted"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            <Icon.ext />
            <span className="eyebrow hide-mobile" style={{ fontSize: 10 }}>
              Vinted
            </span>
          </a>
        </div>
      </div>

      {isHome && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 4,
            paddingTop: 6,
          }}
        >
          <Link href="/">
            <Wordmark color="var(--deep)" size={26} tracking={0.42} />
          </Link>
          <div style={{ fontFamily: 'var(--display)', fontStyle: 'italic', fontSize: 12, opacity: 0.6 }}>
            curated wax · sold via Vinted · est. MMXXIV
          </div>
        </div>
      )}
    </header>
  );
}
