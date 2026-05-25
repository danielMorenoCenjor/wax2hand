// Listing view — sidebar filters with real state, sort, grid

function Listing() {
  const { view, navigate } = useW2H();
  const initialCut = view.params.cut || null;

  // Filter state
  const [filters, setFilters] = React.useState({
    cut: initialCut ? [initialCut] : [],
    size: [],
    cond: [],
    treatment: [],
    tone: [],
    decade: [],
    priceMax: 300,
  });
  const [sort, setSort] = React.useState('recent');
  const [view2, setView2] = React.useState('grid');

  // Update when navigation params change (e.g., user clicks Bedale category)
  React.useEffect(() => {
    setFilters(prev => ({ ...prev, cut: initialCut ? [initialCut] : prev.cut }));
  }, [initialCut]);

  const filtered = React.useMemo(() => {
    let r = JACKETS.filter(j => {
      if (filters.cut.length && !filters.cut.includes(j.cut)) return false;
      if (filters.size.length && !filters.size.includes(j.size)) return false;
      if (filters.cond.length && !filters.cond.includes(j.cond)) return false;
      if (filters.treatment.length && !filters.treatment.includes(j.tag)) return false;
      if (filters.tone.length && !filters.tone.includes(j.tone)) return false;
      if (filters.decade.length && !filters.decade.includes(j.decade)) return false;
      if (j.price > filters.priceMax) return false;
      return true;
    });
    if (sort === 'price-asc')   r = [...r].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc')  r = [...r].sort((a, b) => b.price - a.price);
    if (sort === 'year-asc')    r = [...r].sort((a, b) => a.year - b.year);
    if (sort === 'year-desc')   r = [...r].sort((a, b) => b.year - a.year);
    return r;
  }, [filters, sort]);

  const toggle = (key, value) => {
    setFilters(prev => {
      const has = prev[key].includes(value);
      return { ...prev, [key]: has ? prev[key].filter(x => x !== value) : [...prev[key], value] };
    });
  };

  const clearAll = () => setFilters({ cut:[], size:[], cond:[], treatment:[], tone:[], decade:[], priceMax: 300 });

  const activeFilters = Object.entries(filters).flatMap(([k, v]) => {
    if (Array.isArray(v)) return v.map(x => ({ key: k, value: x }));
    if (k === 'priceMax' && v < 300) return [{ key: 'priceMax', value: '< €' + v }];
    return [];
  });

  // Count availabilities for sidebar
  const countFor = (key, value) => {
    return JACKETS.filter(j => {
      if (key === 'cut' && j.cut !== value) return false;
      if (key === 'size' && j.size !== value) return false;
      if (key === 'cond' && j.cond !== value) return false;
      if (key === 'treatment' && j.tag !== value) return false;
      if (key === 'tone' && j.tone !== value) return false;
      if (key === 'decade' && j.decade !== value) return false;
      return true;
    }).length;
  };

  return (
    <div className="view-fade">
      {/* Page banner */}
      <section style={{
        padding: '60px 56px 44px', borderBottom: '1px solid var(--line)',
        display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 50, alignItems: 'center',
      }}>
        <div>
          <div className="eyebrow" style={{ marginBottom: 14, color: 'var(--leather)', display: 'flex', gap: 10 }}>
            <a onClick={() => navigate('home')}>Inicio</a><span>›</span>
            <span style={{ textTransform: 'capitalize' }}>{view.params.category || 'Caballero'}</span>
            <span>›</span><span style={{ color: 'var(--ink)' }}>Wax jackets</span>
          </div>
          <h1 className="display" style={{ fontSize: 76, lineHeight: 0.96, margin: 0 }}>
            Wax jackets, <span style={{ fontStyle: 'italic' }}>{view.params.category || 'caballero'}</span>.
          </h1>
          <p style={{ fontSize: 15, lineHeight: 1.6, maxWidth: 540, marginTop: 18, opacity: 0.82 }}>
            {filtered.length} {filtered.length === 1 ? 'pieza coincide' : 'piezas coinciden'} con tus filtros.
            Cada una con su historia y su listing en Vinted.
          </p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
          <div className="display italic" style={{ fontSize: 64, lineHeight: 0.9 }}>{filtered.length}</div>
          <div className="eyebrow" style={{ opacity: 0.65 }}>lots disponibles</div>
          <div style={{ display: 'flex', gap: 14, marginTop: 12, fontSize: 13, opacity: 0.8 }}>
            <span><b className="display italic" style={{ fontSize: 18 }}>{JACKETS.filter(j => j.sold).length}</b> sold</span>
            <span style={{ opacity: 0.4 }}>·</span>
            <span><b className="display italic" style={{ fontSize: 18 }}>{JACKETS.filter(j => j.tag === 'Re-waxed').length}</b> re-waxed</span>
          </div>
        </div>
      </section>

      {/* Filter chip row */}
      <div style={{
        padding: '16px 56px', borderBottom: '1px solid var(--line)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          {activeFilters.length > 0 ? (
            <>
              <span className="eyebrow" style={{ opacity: 0.6 }}>Aplicados:</span>
              {activeFilters.map(({ key, value }) => (
                <span key={key + value} className="chip" onClick={() => {
                  if (key === 'priceMax') setFilters(prev => ({ ...prev, priceMax: 300 }));
                  else toggle(key, value);
                }}>
                  {value}{Icon.close(10)}
                </span>
              ))}
              <button className="btn link sm" onClick={clearAll}
                style={{ fontSize: 10, padding: 0, opacity: 0.7 }}>Limpiar todo</button>
            </>
          ) : (
            <span className="eyebrow" style={{ opacity: 0.55 }}>Sin filtros aplicados — viendo todo el catálogo</span>
          )}
        </div>
        <div style={{ display: 'flex', gap: 22, alignItems: 'center' }}>
          <label className="eyebrow" style={{ opacity: 0.7, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            Vista:
            <span onClick={() => setView2('grid')} style={{ cursor: 'pointer', borderBottom: view2 === 'grid' ? '1px solid currentColor' : 'none', paddingBottom: 2 }}>Cuadrícula</span>
            <span style={{ opacity: 0.4 }}>/</span>
            <span onClick={() => setView2('list')} style={{ cursor: 'pointer', borderBottom: view2 === 'list' ? '1px solid currentColor' : 'none', paddingBottom: 2 }}>Lista</span>
          </label>
          <label className="eyebrow" style={{ opacity: 0.7, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            Ordenar:
            <select value={sort} onChange={(e) => setSort(e.target.value)}
              style={{ background: 'transparent', border: 0, font: 'inherit', cursor: 'pointer', color: 'inherit' }}>
              <option value="recent">Recientes</option>
              <option value="price-asc">Precio ↑</option>
              <option value="price-desc">Precio ↓</option>
              <option value="year-asc">Año ↑</option>
              <option value="year-desc">Año ↓</option>
            </select>
          </label>
        </div>
      </div>

      {/* Two-column layout */}
      <section style={{ padding: '36px 56px 80px', display: 'grid', gridTemplateColumns: '240px 1fr', gap: 50 }}>
        {/* Sidebar */}
        <aside style={{ fontSize: 13.5 }}>
          {[
            { k: 'cut',       h: 'Silueta',     items: FACETS.cut },
            { k: 'size',      h: 'Talla (chest)', items: FACETS.size },
            { k: 'cond',      h: 'Condición',    items: FACETS.cond, fmt: x => CONDITION_LABEL[x] },
            { k: 'treatment', h: 'Tratamiento', items: FACETS.treatment },
            { k: 'tone',      h: 'Tono',        items: FACETS.tone },
            { k: 'decade',    h: 'Década',      items: FACETS.decade },
          ].map(sec => (
            <FilterGroup key={sec.k} h={sec.h} items={sec.items} fmt={sec.fmt}
              selected={filters[sec.k]}
              toggle={(v) => toggle(sec.k, v)}
              count={(v) => countFor(sec.k, v)}
            />
          ))}
          <div style={{ padding: '18px 0' }}>
            <div className="eyebrow" style={{ marginBottom: 12, color: 'var(--leather)' }}>Precio</div>
            <input type="range" min="80" max="300" step="10"
              value={filters.priceMax}
              onChange={(e) => setFilters(prev => ({ ...prev, priceMax: +e.target.value }))}
              style={{ width: '100%', accentColor: 'var(--deep)' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--nav)', fontSize: 11, letterSpacing: '0.16em', marginTop: 4, opacity: 0.8 }}>
              <span>€80</span><span>hasta <b>€{filters.priceMax}</b></span>
            </div>
          </div>
        </aside>

        {/* Grid */}
        <div>
          {filtered.length > 0 ? (
            view2 === 'grid' ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28, rowGap: 44 }}>
                {filtered.map(j => <ProductCard key={j.id} j={j} />)}
              </div>
            ) : (
              <ListingTable items={filtered} />
            )
          ) : (
            <div style={{
              padding: '80px 40px', textAlign: 'center',
              border: '1px dashed var(--line)', background: 'rgba(110,74,42,0.05)',
            }}>
              <div className="display italic" style={{ fontSize: 32 }}>Nada encaja todavía.</div>
              <p style={{ marginTop: 14, opacity: 0.7, maxWidth: 380, margin: '14px auto 0' }}>
                Prueba a quitar algún filtro o suscríbete a la libreta — avisamos cuando entren piezas nuevas que coincidan.
              </p>
              <button className="btn ghost" onClick={clearAll} style={{ marginTop: 22 }}>Limpiar filtros</button>
            </div>
          )}

          {/* Inline editorial card */}
          {filtered.length >= 6 && (
            <div style={{
              margin: '50px 0', padding: 36, background: 'var(--deep)', color: 'var(--ivory)',
              display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36, alignItems: 'center',
            }}>
              <div>
                <div className="eyebrow" style={{ opacity: 0.7, marginBottom: 12, color: '#d6c79c' }}>El servicio gratuito</div>
                <h3 className="display italic" style={{ fontSize: 36, lineHeight: 1.05, margin: 0 }}>
                  Re-encerado gratis, de por vida.
                </h3>
                <p style={{ fontSize: 14, lineHeight: 1.6, opacity: 0.88, marginTop: 14, maxWidth: 380 }}>
                  Cada dos inviernos, traes la chaqueta de vuelta al taller. La devolvemos
                  limpia, encerada de nuevo y vestida para otra década.
                </p>
              </div>
              <Ph height={170} dark tone="#0f1610" label="atelier · hot wax, horsehair brush, kraft paper" />
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function FilterGroup({ h, items, selected, toggle, count, fmt }) {
  const [open, setOpen] = React.useState(true);
  return (
    <div style={{ padding: '18px 0', borderBottom: '1px solid var(--line)' }}>
      <button onClick={() => setOpen(o => !o)} style={{
        width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: open ? 14 : 0,
      }}>
        <span className="eyebrow" style={{ color: 'var(--leather)' }}>{h}</span>
        <span className="eyebrow" style={{ opacity: 0.6 }}>{open ? '−' : '+'}</span>
      </button>
      {open && (
        <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {items.map(it => {
            const isOn = selected.includes(it);
            const label = fmt ? fmt(it) : it;
            return (
              <li key={it}>
                <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
                  onClick={() => toggle(it)}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span className={'cb' + (isOn ? ' is-on' : '')} />
                    <span style={{ opacity: isOn ? 1 : 0.85 }}>{label}</span>
                  </span>
                  <span style={{ opacity: 0.55, fontFamily: 'var(--nav)', fontSize: 10, letterSpacing: '0.1em' }}>{count && count(it)}</span>
                </label>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function ListingTable({ items }) {
  const { navigate } = useW2H();
  return (
    <div>
      <div style={{
        display: 'grid', gridTemplateColumns: '50px 100px 1.6fr 1fr 0.6fr 0.6fr 110px 110px',
        gap: 16, padding: '14px 0', borderTop: '2px solid var(--ink)', borderBottom: '1px solid var(--ink)',
        fontFamily: 'var(--nav)', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase',
      }}>
        <span>Lot</span><span>Plate</span><span>Description</span><span>Provenance</span><span>Year</span><span>Size</span><span>Cond.</span><span style={{ textAlign: 'right' }}>Price</span>
      </div>
      {items.map(j => (
        <div key={j.id} onClick={() => navigate('product', { id: j.id })} style={{
          display: 'grid', gridTemplateColumns: '50px 100px 1.6fr 1fr 0.6fr 0.6fr 110px 110px',
          gap: 16, padding: '16px 0', borderBottom: '1px solid var(--line)', alignItems: 'center', cursor: 'pointer',
          transition: 'background 180ms',
        }} onMouseEnter={e => e.currentTarget.style.background = 'rgba(110,74,42,0.06)'}
           onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
          <span className="display italic" style={{ fontSize: 24 }}>{j.lot}</span>
          <Ph height={78} width={88} tone={TONES[j.tone].dark} dark label="" />
          <div>
            <div className="display italic" style={{ fontSize: 20 }}>{j.name}</div>
            <div style={{ fontSize: 12.5, opacity: 0.7, marginTop: 3 }}>{j.cut} · {j.tone} · {j.tag.toLowerCase()}</div>
          </div>
          <div style={{ fontSize: 12.5, fontStyle: 'italic', opacity: 0.78, lineHeight: 1.4 }}>{j.provenance}</div>
          <span className="display italic" style={{ fontSize: 17 }}>{j.year}</span>
          <span className="eyebrow">{j.size}</span>
          <Condition level={j.cond} />
          <div style={{ textAlign: 'right' }}>
            <div className="display italic" style={{ fontSize: 20 }}>€{j.price}</div>
            <div className="eyebrow" style={{ fontSize: 9, opacity: 0.55, marginTop: 2 }}>vía Vinted ↗</div>
          </div>
        </div>
      ))}
    </div>
  );
}

Object.assign(window, { Listing, FilterGroup, ListingTable });
