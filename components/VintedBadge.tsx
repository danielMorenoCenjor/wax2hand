export function VintedBadge({ inverse, compact }: { inverse?: boolean; compact?: boolean } = {}) {
  return (
    <span
      className="vp"
      style={{
        color: inverse ? 'var(--ivory)' : 'var(--ink)',
        fontSize: compact ? 9 : 10,
        padding: compact ? '3px 8px' : '4px 10px',
      }}
    >
      <svg width="9" height="9" viewBox="0 0 10 10" style={{ flex: 'none' }}>
        <circle cx="5" cy="5" r="4" fill="none" stroke="currentColor" strokeWidth="1" />
        <path d="M3 5l1.5 1.5L7 4" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="square" />
      </svg>
      Sold via Vinted
    </span>
  );
}
