import type { CSSProperties, ReactNode } from 'react';

export function Placeholder({
  height,
  width,
  tone,
  dark,
  label,
  style,
  children,
  className,
}: {
  height?: number | string;
  width?: number | string;
  tone?: string;
  dark?: boolean;
  label?: string;
  style?: CSSProperties;
  children?: ReactNode;
  className?: string;
}) {
  const bg = tone || (dark ? '#3a4a2a' : '#d9cfb7');
  const fg = dark ? '#efe7d4' : 'rgba(26,23,20,0.55)';
  return (
    <div
      className={'ph ' + (dark ? '' : 'light ') + (className || '')}
      style={{
        background: bg,
        color: fg,
        width: width || '100%',
        height: height || '100%',
        ...style,
      }}
    >
      {children}
      {label && (
        <span className="ph-label" style={{ color: fg }}>
          {label}
        </span>
      )}
    </div>
  );
}
