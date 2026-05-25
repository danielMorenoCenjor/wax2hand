const LABELS: Record<string, string> = {
  excellent: 'Excellent',
  good: 'Good',
  worn: 'Worn-in',
  new: 'Like new',
  used: 'Good',
  satisfactory: 'Worn-in',
};

const DOTS: Record<string, number> = {
  excellent: 3,
  good: 2,
  worn: 1,
  new: 3,
  used: 2,
  satisfactory: 1,
};

export function Condition({ level, dark }: { level?: string; dark?: boolean }) {
  const key = (level || 'good').toLowerCase();
  const dots = DOTS[key] ?? 2;
  const label = LABELS[key] ?? level ?? 'Good';
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 7,
        fontFamily: 'var(--nav)',
        fontSize: 10,
        letterSpacing: '0.16em',
        textTransform: 'uppercase',
        color: dark ? 'var(--ivory)' : 'var(--ink)',
        opacity: 0.85,
      }}
    >
      <span style={{ display: 'inline-flex', gap: 3 }}>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            style={{
              width: 5,
              height: 5,
              borderRadius: 999,
              background: i < dots ? 'currentColor' : 'transparent',
              border: '1px solid currentColor',
              opacity: i < dots ? 1 : 0.4,
            }}
          />
        ))}
      </span>
      {label}
    </span>
  );
}
