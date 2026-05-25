type IconProps = { size?: number };

export const Icon = {
  search: ({ size = 16 }: IconProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2">
      <circle cx="7" cy="7" r="4.5" />
      <path d="M10.5 10.5L14 14" />
    </svg>
  ),
  user: ({ size = 16 }: IconProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2">
      <circle cx="8" cy="6" r="3" />
      <path d="M2.5 14c1-3 4-4.5 5.5-4.5S12.5 11 13.5 14" />
    </svg>
  ),
  heart: ({ size = 16, filled = false }: IconProps & { filled?: boolean } = {}) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.2">
      <path d="M8 13.5s-5-3.2-5-7A2.8 2.8 0 018 4.5 2.8 2.8 0 0113 6.5c0 3.8-5 7-5 7z" />
    </svg>
  ),
  arrow: ({ size = 14 }: IconProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2">
      <path d="M2 8h12M9 4l5 4-5 4" />
    </svg>
  ),
  close: ({ size = 16 }: IconProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2">
      <path d="M3 3l10 10M13 3L3 13" />
    </svg>
  ),
  ext: ({ size = 12 }: IconProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.2">
      <path d="M4 2H2v8h8V8M7 2h3v3M5 7l5-5" />
    </svg>
  ),
};
