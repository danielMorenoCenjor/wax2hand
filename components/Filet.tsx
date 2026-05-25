import type { CSSProperties } from 'react';

export function Filet({ color, style }: { color?: string; style?: CSSProperties }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: color || 'currentColor', ...style }}>
      <div style={{ flex: 1, height: 1, background: 'currentColor', opacity: 0.35 }} />
      <svg width="28" height="10" viewBox="0 0 28 10" style={{ flex: 'none' }}>
        <path d="M0 5 L10 5 L14 1 L18 5 L28 5" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.7" />
        <circle cx="14" cy="5" r="1.2" fill="currentColor" opacity="0.7" />
      </svg>
      <div style={{ flex: 1, height: 1, background: 'currentColor', opacity: 0.35 }} />
    </div>
  );
}
