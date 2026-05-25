export function Wordmark({
  color,
  size = 18,
  tracking = 0.36,
}: {
  color?: string;
  size?: number;
  tracking?: number;
}) {
  return (
    <span
      style={{
        fontFamily: 'var(--nav)',
        textTransform: 'uppercase',
        letterSpacing: tracking + 'em',
        fontSize: size,
        fontWeight: 500,
        color: color || 'inherit',
        display: 'inline-flex',
        alignItems: 'baseline',
      }}
    >
      wax
      <span
        style={{
          fontFamily: 'var(--display)',
          textTransform: 'lowercase',
          fontStyle: 'italic',
          letterSpacing: 0,
          padding: '0 1px',
          fontWeight: 500,
        }}
      >
        2
      </span>
      hand
    </span>
  );
}
