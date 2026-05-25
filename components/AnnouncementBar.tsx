'use client';

import { useEffect, useState } from 'react';

const MSGS = [
  'Curated wax jackets · Sold via Vinted',
  'Inspeccionadas a mano · Re-enceradas cuando hace falta',
  'Envío gestionado por Vinted · Buyer Protection',
  'Una pieza · una historia',
];

export function AnnouncementBar() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % MSGS.length), 4200);
    return () => clearInterval(t);
  }, []);
  return (
    <div
      style={{
        background: 'var(--deep)',
        color: 'var(--ivory)',
        height: 34,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'var(--nav)',
        fontSize: 11,
        letterSpacing: '0.24em',
        textTransform: 'uppercase',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {MSGS.map((m, idx) => (
        <span
          key={idx}
          style={{
            position: 'absolute',
            transition: 'opacity 600ms, transform 600ms',
            opacity: idx === i ? 1 : 0,
            transform: `translateY(${idx === i ? 0 : idx < i ? -10 : 10}px)`,
          }}
        >
          {m}
        </span>
      ))}
    </div>
  );
}
