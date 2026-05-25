// Shared UI atoms + chrome (Header, Footer, ProductCard, Drawer, Toast)

// ── Wordmark ───────────────────────────────────────────────────────
function Wordmark({ color, size = 18, tracking = 0.36 }) {
  return (
    <span style={{
      fontFamily: 'var(--nav)',
      textTransform: 'uppercase',
      letterSpacing: tracking + 'em',
      fontSize: size, fontWeight: 500, color: color || 'inherit',
      display: 'inline-flex', alignItems: 'baseline',
    }}>
      wax<span style={{ fontFamily: 'var(--display)', textTransform: 'lowercase', fontStyle: 'italic', letterSpacing: 0, padding: '0 1px', fontWeight: 500 }}>2</span>hand
    </span>
  );
}

// ── Monogram ──────────────────────────────────────────────────────
function Monogram({ size = 36, color }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'baseline', gap: 1,
      fontFamily: 'var(--display)', fontStyle: 'italic', fontWeight: 500,
      fontSize: size, lineHeight: 0.9, color: color || 'inherit',
      letterSpacing: '-0.04em',
    }}>
      <span>W</span>
      <span style={{ fontSize: size * 0.5, transform: 'translateY(-' + size * 0.18 + 'px)', display: 'inline-block', opacity: 0.85 }}>2</span>
      <span>H</span>
    </span>
  );
}

// ── Icons ─────────────────────────────────────────────────────────
const Icon = {
  search: (s=16)=> <svg width={s} height={s} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5L14 14"/></svg>,
  user:   (s=16)=> <svg width={s} height={s} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2"><circle cx="8" cy="6" r="3"/><path d="M2.5 14c1-3 4-4.5 5.5-4.5S12.5 11 13.5 14"/></svg>,
  bag:    (s=16)=> <svg width={s} height={s} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M3 5h10l-1 9H4z"/><path d="M5.5 5V3.5a2.5 2.5 0 015 0V5"/></svg>,
  heart:  (s=16, filled)=> <svg width={s} height={s} viewBox="0 0 16 16" fill={filled?'currentColor':'none'} stroke="currentColor" strokeWidth="1.2"><path d="M8 13.5s-5-3.2-5-7A2.8 2.8 0 018 4.5 2.8 2.8 0 0113 6.5c0 3.8-5 7-5 7z"/></svg>,
  arrow:  (s=14)=> <svg width={s} height={s} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M2 8h12M9 4l5 4-5 4"/></svg>,
  close:  (s=16)=> <svg width={s} height={s} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M3 3l10 10M13 3L3 13"/></svg>,
  check:  (s=18)=> <svg width={s} height={s} viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.2"><circle cx="9" cy="9" r="7.5"/><path d="M5 9.5l2.5 2.5L13 6.5"/></svg>,
  ext:    (s=12)=> <svg width={s} height={s} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M4 2H2v8h8V8M7 2h3v3M5 7l5-5"/></svg>,
};

// ── Placeholder ───────────────────────────────────────────────────
function Ph({ height, width, tone, dark, label, light, style, children, className }) {
  const bg = tone || (dark ? '#3a4a2a' : '#d9cfb7');
  const fg = light || dark ? '#efe7d4' : 'rgba(26,23,20,0.55)';
  return (
    <div className={'ph ' + (dark ? '' : 'light ') + (className || '')}
      style={{ background: bg, color: fg, width: width || '100%', height: height || '100%', ...style }}>
      {children}
      {label && <span className="ph-label" style={{ color: fg }}>{label}</span>}
    </div>
  );
}

// ── Vinted badge ──────────────────────────────────────────────────
function VintedBadge({ inverse, compact }) {
  return (
    <span className="vp" style={{
      color: inverse ? 'var(--ivory)' : 'var(--ink)',
      fontSize: compact ? 9 : 10, padding: compact ? '3px 8px' : '4px 10px',
    }}>
      <svg width="9" height="9" viewBox="0 0 10 10" style={{ flex: 'none' }}>
        <circle cx="5" cy="5" r="4" fill="none" stroke="currentColor" strokeWidth="1" />
        <path d="M3 5l1.5 1.5L7 4" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="square" />
      </svg>
      Sold via Vinted
    </span>
  );
}

// ── Condition dots ────────────────────────────────────────────────
function Condition({ level, dark }) {
  const map = { excellent: 3, good: 2, worn: 1 };
  const dots = map[level] || 2;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 7,
      fontFamily: 'var(--nav)', fontSize: 10, letterSpacing: '0.16em',
      textTransform: 'uppercase', color: dark ? 'var(--ivory)' : 'var(--ink)',
      opacity: 0.85,
    }}>
      <span style={{ display: 'inline-flex', gap: 3 }}>
        {[0,1,2].map(i => (
          <span key={i} style={{
            width: 5, height: 5, borderRadius: 999,
            background: i < dots ? 'currentColor' : 'transparent',
            border: '1px solid currentColor',
            opacity: i < dots ? 1 : 0.4,
          }} />
        ))}
      </span>
      {CONDITION_LABEL[level]}
    </span>
  );
}

// ── Filet ─────────────────────────────────────────────────────────
function Filet({ color, style }) {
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

// ── Announcement bar ──────────────────────────────────────────────
function AnnouncementBar() {
  const msgs = [
    'Curated wax jackets · Sold via Vinted',
    'Re-encerado de por vida, gratis',
    'Envío gestionado por Vinted · 3 a 7 días',
    'Vol. III · N° XII — autumn catalogue · 33 lots',
  ];
  const [i, setI] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setI(x => (x + 1) % msgs.length), 4200);
    return () => clearInterval(t);
  }, []);
  return (
    <div style={{
      background: 'var(--deep)', color: 'var(--ivory)', height: 34,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: 'var(--nav)', fontSize: 11, letterSpacing: '0.24em',
      textTransform: 'uppercase', overflow: 'hidden', position: 'relative',
    }}>
      {msgs.map((m, idx) => (
        <span key={idx} style={{
          position: 'absolute', transition: 'opacity 600ms, transform 600ms',
          opacity: idx === i ? 1 : 0,
          transform: 'translateY(' + (idx === i ? 0 : (idx < i ? -10 : 10)) + 'px)',
        }}>{m}</span>
      ))}
    </div>
  );
}

// ── Header ────────────────────────────────────────────────────────
function Header() {
  const { view, navigate, cart, setDrawer, favs } = useW2H();
  const isHome = view.name === 'home';

  return (
    <>
      <AnnouncementBar />
      <header style={{
        padding: '22px 56px 16px',
        borderBottom: '1px solid var(--line)',
        background: 'var(--ivory)',
        position: 'sticky', top: 0, zIndex: 30,
      }}>
        {/* utility row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: isHome ? 16 : 0 }}>
          <nav style={{ display: 'flex', gap: 28 }}>
            {[
              ['caballero',   { name:'listing', params:{ category:'caballero' } }],
              ['mujer',       { name:'listing', params:{ category:'mujer' } }],
              ['niño',        { name:'listing', params:{ category:'niño' } }],
              ['re-encerado', { name:'atelier' }],
              ['el diario',   { name:'journal' }],
            ].map(([t, route]) => (
              <a key={t}
                className={'nav-link eyebrow' + (view.name === route.name ? ' is-active' : '')}
                onClick={() => navigate(route.name, route.params || {})}>
                {t}
              </a>
            ))}
          </nav>

          {!isHome && (
            <a className="nav-link" onClick={() => navigate('home')} style={{ cursor: 'pointer' }}>
              <Wordmark color="var(--deep)" size={18} tracking={0.36} />
            </a>
          )}

          <div style={{ display: 'flex', gap: 22, alignItems: 'center', color: 'var(--deep)' }}>
            <button title="Buscar">{Icon.search()}</button>
            <button title="Cuenta">{Icon.user()}</button>
            <button title="Favoritos" style={{ position: 'relative' }}>
              {Icon.heart()}
              {favs.size > 0 && (
                <span style={{
                  position: 'absolute', top: -6, right: -8, minWidth: 14, height: 14,
                  borderRadius: 999, background: 'var(--accent)', color: 'var(--ivory)',
                  fontFamily: 'var(--nav)', fontSize: 9, letterSpacing: 0,
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  padding: '0 4px',
                }}>{favs.size}</span>
              )}
            </button>
            <button title="Cesta" onClick={() => setDrawer(true)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 8, position: 'relative' }}>
              {Icon.bag()}
              <span style={{ fontFamily: 'var(--nav)', fontSize: 11, letterSpacing: '0.18em' }}>({cart.length})</span>
            </button>
          </div>
        </div>

        {/* big centered wordmark, only on home */}
        {isHome && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, paddingTop: 6 }}>
            <Wordmark color="var(--deep)" size={26} tracking={0.42} />
            <div style={{ fontFamily: 'var(--display)', fontStyle: 'italic', fontSize: 12, opacity: 0.6 }}>
              curated wax · second edition · est. MMXXIV
            </div>
          </div>
        )}
      </header>
    </>
  );
}

// ── Footer ────────────────────────────────────────────────────────
function Footer() {
  const { navigate } = useW2H();
  return (
    <footer style={{ background: 'var(--deep)', color: 'var(--ivory)', padding: '70px 56px 36px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 50, marginBottom: 50 }}>
        <div style={{ flex: '1.2 1 0' }}>
          <Wordmark color="var(--ivory)" size={22} tracking={0.38} />
          <p style={{ fontFamily: 'var(--display)', fontStyle: 'italic', fontSize: 15, lineHeight: 1.5, marginTop: 16, opacity: 0.8, maxWidth: 320 }}>
            "A waxed jacket isn't bought, it's inherited."
            <br />
            <span style={{ fontFamily: 'var(--nav)', fontStyle: 'normal', fontSize: 10.5, letterSpacing: '0.18em', textTransform: 'uppercase', opacity: 0.7 }}>
              — Estate sale, Wensleydale, 1994
            </span>
          </p>
          <div style={{ marginTop: 20 }}><VintedBadge inverse compact /></div>
        </div>
        {[
          ['Comprar', ['Wax jackets','Quilted','Tweed','Botas','Accesorios']],
          ['Atelier', ['Re-encerado','Reparaciones','Vender la tuya','Reservar plaza']],
          ['Casa',    ['Sobre nosotros','Cómo funciona','Contacto','El diario']],
          ['Vinted',  ['Cómo compras','Buyer Protection','FAQ envíos']],
        ].map(([h, items]) => (
          <div key={h} style={{ flex: 1 }}>
            <div className="eyebrow" style={{ marginBottom: 14, opacity: 0.7 }}>{h}</div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 9, fontSize: 13.5, opacity: 0.88 }}>
              {items.map(x => <li key={x} style={{ cursor: 'pointer' }}>{x}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.18)', paddingTop: 22, fontFamily: 'var(--nav)', fontSize: 10.5, letterSpacing: '0.2em', textTransform: 'uppercase', opacity: 0.7 }}>
        <span>© MMXXVI wax2hand · curated in Madrid</span>
        <span>53.9°N · 1.8°W</span>
        <span>Privacidad · Cookies · Vinted T&amp;Cs</span>
      </div>
    </footer>
  );
}

// ── Product card ──────────────────────────────────────────────────
function ProductCard({ j, size = 'md' }) {
  const { navigate, favs, toggleFav } = useW2H();
  const tone = TONES[j.tone] || { dark: '#3a4a2a' };
  const fav = favs.has(j.id);
  const h = size === 'sm' ? 320 : size === 'lg' ? 460 : 380;

  return (
    <div className="card" onClick={() => navigate('product', { id: j.id })}>
      <div style={{ position: 'relative' }}>
        <div className="card-img" style={{ position: 'relative' }}>
          <Ph height={h} tone={tone.dark} dark label={j.name.toLowerCase() + ' · ' + j.tone.toLowerCase()} />
        </div>
        {j.sold && (
          <div style={{
            position: 'absolute', inset: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'rgba(15,18,12,0.5)', color: 'var(--ivory)',
          }}>
            <span style={{
              fontFamily: 'var(--display)', fontStyle: 'italic', fontSize: 24,
              border: '1px solid currentColor', padding: '8px 22px',
            }}>Re-homed</span>
          </div>
        )}
        <div style={{ position: 'absolute', top: 12, left: 12 }}>
          <span style={{
            background: 'var(--ivory)', color: 'var(--ink)',
            fontFamily: 'var(--nav)', fontSize: 9, letterSpacing: '0.2em',
            textTransform: 'uppercase', padding: '4px 8px',
          }}>{j.tag}</span>
        </div>
        <button
          onClick={(e) => { e.stopPropagation(); toggleFav(j.id); }}
          title={fav ? 'Quitar de favoritos' : 'Guardar'}
          style={{ position: 'absolute', top: 10, right: 10, color: 'var(--ivory)', padding: 6 }}>
          {Icon.heart(18, fav)}
        </button>
        <div className="card-overlay">
          <span className="eyebrow" style={{ letterSpacing: '0.18em', fontSize: 10 }}>Ver lot {j.lot} →</span>
          <span className="mono" style={{ fontSize: 10, opacity: 0.8 }}>{j.year}</span>
        </div>
      </div>
      <div style={{ marginTop: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <div className="display italic" style={{ fontSize: 19, lineHeight: 1.2 }}>{j.name}</div>
          <div style={{ fontFamily: 'var(--body)', fontSize: 16, fontWeight: 500 }}>€{j.price}</div>
        </div>
        <div className="eyebrow" style={{ marginTop: 5, opacity: 0.65, fontSize: 10 }}>
          {j.year} · {j.size} / {j.sizeEU} · {j.tone}
        </div>
        <div style={{ marginTop: 9, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Condition level={j.cond} />
          <VintedBadge compact />
        </div>
      </div>
    </div>
  );
}

// ── Toast (rendered globally) ─────────────────────────────────────
function ToastHost() {
  const { toast } = useW2H();
  if (!toast) return null;
  return <div key={toast} className="toast">{toast}</div>;
}

Object.assign(window, {
  Wordmark, Monogram, Icon, Ph, VintedBadge, Condition, Filet,
  AnnouncementBar, Header, Footer, ProductCard, ToastHost,
});
