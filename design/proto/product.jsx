// Product (ficha) — gallery, provenance, addons, reserve → cart

function Product() {
  const { view, navigate, addToCart, favs, toggleFav } = useW2H();
  const j = getJacket(view.params.id) || JACKETS[0];

  const [imgIdx, setImgIdx] = React.useState(0);
  const [size, setSize] = React.useState(j.size);
  const [addons, setAddons] = React.useState(new Set(['wax']));

  // Reset gallery when navigating to a new product
  React.useEffect(() => { setImgIdx(0); setSize(j.size); }, [j.id]);

  const tone = TONES[j.tone];
  const galleryShots = [
    ['front · on stand',   tone.light],
    ['back · vent open',   tone.dark],
    ['collar · brass cord',tone.light],
    ['inner · tartan lining', '#5a3a22'],
    ['pocket · worn',      tone.dark],
    ['hem · stitch detail',tone.light],
    ['label · YKK',        '#6e5a3a'],
    ['flat lay',           tone.light],
  ];

  const sizes = ['C38','C40','C42','C44'];

  const toggleAddon = (id) => {
    setAddons(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const fav = favs.has(j.id);

  const handleReserve = () => {
    if (j.sold) return;
    addToCart(j.id, size, { addons: [...addons] });
  };

  const related = JACKETS.filter(x => x.id !== j.id && x.cut === j.cut).slice(0, 4);
  const moreFromWardrobe = JACKETS.filter(x => x.id !== j.id).slice(0, 4);

  return (
    <div className="view-fade">
      {/* breadcrumb */}
      <div style={{ padding: '20px 56px', borderBottom: '1px solid var(--line)' }}>
        <div className="eyebrow" style={{ display: 'flex', gap: 10, opacity: 0.75 }}>
          <a onClick={() => navigate('home')}>Inicio</a><span>›</span>
          <a onClick={() => navigate('listing', { category: 'caballero' })}>Caballero</a><span>›</span>
          <a onClick={() => navigate('listing', { category: 'caballero' })}>Wax jackets</a><span>›</span>
          <span style={{ color: 'var(--ink)' }}>Lot {j.lot} · {j.name}</span>
        </div>
      </div>

      <section style={{ padding: '40px 56px 60px', display: 'grid', gridTemplateColumns: '1fr 460px', gap: 50, alignItems: 'flex-start' }}>
        {/* Gallery */}
        <div>
          <div style={{ position: 'relative' }}>
            <Ph height={700} tone={galleryShots[imgIdx][1]} dark
              label={galleryShots[imgIdx][0] + ' · ' + j.name.toLowerCase()} />

            {/* Lot tag */}
            <div style={{
              position: 'absolute', top: 18, left: 18, background: 'var(--ivory)', color: 'var(--ink)',
              padding: '6px 12px', fontFamily: 'var(--nav)', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase',
            }}>
              Lot N°{j.lot} · {j.tag}
            </div>

            {/* fav button */}
            <button
              onClick={() => toggleFav(j.id)}
              style={{ position: 'absolute', top: 14, right: 18, color: 'var(--ivory)', padding: 8 }}>
              {Icon.heart(20, fav)}
            </button>

            {/* prev/next */}
            <button onClick={() => setImgIdx((imgIdx - 1 + galleryShots.length) % galleryShots.length)}
              style={{
                position: 'absolute', left: 18, top: '50%', transform: 'translateY(-50%)',
                background: 'rgba(0,0,0,0.25)', color: 'var(--ivory)', width: 40, height: 40,
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center', borderRadius: 999,
              }}>‹</button>
            <button onClick={() => setImgIdx((imgIdx + 1) % galleryShots.length)}
              style={{
                position: 'absolute', right: 18, top: '50%', transform: 'translateY(-50%)',
                background: 'rgba(0,0,0,0.25)', color: 'var(--ivory)', width: 40, height: 40,
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center', borderRadius: 999,
              }}>›</button>

            {/* counter */}
            <div style={{
              position: 'absolute', bottom: 18, right: 18, color: 'var(--ivory)',
              fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '0.18em',
              background: 'rgba(0,0,0,0.35)', padding: '4px 10px',
            }}>{imgIdx + 1} / {galleryShots.length}</div>

            {/* progress dots */}
            <div style={{ position: 'absolute', bottom: 22, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 6 }}>
              {galleryShots.map((_, i) => (
                <span key={i} onClick={() => setImgIdx(i)} style={{
                  width: i === imgIdx ? 22 : 7, height: 4, cursor: 'pointer',
                  background: i === imgIdx ? 'var(--ivory)' : 'rgba(255,255,255,0.5)',
                  transition: 'width 250ms',
                }} />
              ))}
            </div>
          </div>

          {/* Thumb strip */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 8, marginTop: 12 }}>
            {galleryShots.map(([label, tn], i) => (
              <button key={label} onClick={() => setImgIdx(i)}
                style={{ position: 'relative', border: i === imgIdx ? '1.5px solid var(--deep)' : '1px solid transparent', padding: 0 }}>
                <Ph height={64} tone={tn} dark label="" />
              </button>
            ))}
          </div>

          {/* Provenance card */}
          <div style={{
            marginTop: 50, padding: 28, border: '1px solid var(--line)', background: 'rgba(110,74,42,0.05)',
            display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 26, alignItems: 'flex-start',
          }}>
            <Ph height={200} tone="#6e5a3a" label="provenance · the previous owner, polaroid 1991" />
            <div>
              <div className="eyebrow" style={{ color: 'var(--leather)', marginBottom: 10 }}>Procedencia</div>
              <h3 className="display italic" style={{ fontSize: 26, lineHeight: 1.15, margin: 0 }}>
                {j.provenance}.
              </h3>
              <p style={{ fontSize: 14, lineHeight: 1.65, marginTop: 12, opacity: 0.82, margin: '12px 0 0' }}>
                {j.story}
              </p>
              <div className="eyebrow" style={{ display: 'flex', gap: 14, marginTop: 16, opacity: 0.65 }}>
                <span>Adquirida 09.{j.year + 25}</span>
                <span>·</span>
                <span>Re-encerada 10.2026</span>
                <span>·</span>
                <span>Fotografiada 18.X.2026</span>
              </div>
            </div>
          </div>

          {/* Detail blocks */}
          <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
            {[
              ['Tejido y forro', j.fabric + '. ' + j.lining + '.'],
              ['Mediciones (planas, cm)', 'Pecho 56 · Largo espalda 74 · Manga 65 · Hombro 49. Talla declarada ' + j.size + ' / ' + j.sizeEU + '.'],
              ['Estado · condición', CONDITION_LABEL[j.cond] + '. ' + (j.repairs || 'Sin reparaciones documentadas.') + ' Pátina general — el carácter de la prenda.'],
              ['Mantenimiento', 'No lavar en máquina. Cepillar en seco, encerar cada dos inviernos. Re-encerado gratuito de por vida en nuestro taller.'],
            ].map(([t, d]) => (
              <div key={t} style={{ borderTop: '1px solid var(--line)', paddingTop: 16 }}>
                <div className="eyebrow" style={{ marginBottom: 9, color: 'var(--leather)' }}>{t}</div>
                <p style={{ fontSize: 14, lineHeight: 1.65, margin: 0, opacity: 0.85 }}>{d}</p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — buy column */}
        <aside style={{ position: 'sticky', top: 80 }}>
          <div className="eyebrow" style={{ color: 'var(--leather)', marginBottom: 10 }}>
            Lot N° {j.lot} · {j.cut}
          </div>
          <h1 className="display" style={{ fontSize: 46, lineHeight: 1.02, margin: 0 }}>
            {j.name}<br />
            <span style={{ fontStyle: 'italic', opacity: 0.85 }}>{j.cut}, {j.year}</span>
          </h1>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginTop: 22, flexWrap: 'wrap' }}>
            <span className="display" style={{ fontSize: 42, lineHeight: 1 }}>€{j.price}</span>
            <span style={{ fontSize: 13, opacity: 0.55, textDecoration: 'line-through' }}>€{j.orig}</span>
            <span className="eyebrow" style={{ color: 'var(--accent)', fontSize: 10 }}>
              −{Math.round(100 - (j.price/j.orig)*100)}% vs nuevo
            </span>
          </div>
          <div className="eyebrow" style={{ opacity: 0.65, marginTop: 8 }}>
            Envío incluido vía Vinted · entrega 3-7 días
          </div>

          <div style={{ marginTop: 22, display: 'flex', gap: 14, alignItems: 'center' }}>
            <Condition level={j.cond} />
            <span style={{ opacity: 0.5 }}>·</span>
            <span className="display italic" style={{ fontSize: 16 }}>Pieza única — 1 de 1</span>
          </div>

          {/* Size */}
          <div style={{ marginTop: 26 }}>
            <div className="eyebrow" style={{ marginBottom: 10, color: 'var(--leather)', display: 'flex', justifyContent: 'space-between' }}>
              <span>Talla</span>
              <span style={{ opacity: 0.6, textDecoration: 'underline', cursor: 'pointer' }}>Guía de tallas</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
              {sizes.map(s => {
                const isCurrent = s === j.size;
                const cls = isCurrent
                  ? ('swatch ' + (size === s ? 'is-on' : ''))
                  : 'swatch is-off';
                return (
                  <span key={s} className={cls}
                    onClick={() => isCurrent && setSize(s)}>
                    {s}
                  </span>
                );
              })}
            </div>
            <div style={{ fontStyle: 'italic', fontSize: 12.5, marginTop: 10, opacity: 0.7 }}>
              Sólo {j.size} disponible — pieza única. Las demás son referencia del catálogo histórico.
            </div>
          </div>

          {/* Vinted CTA card */}
          <div style={{
            marginTop: 24, padding: 22,
            border: '1px solid var(--deep)', background: 'rgba(0,0,0,0.04)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <span className="eyebrow pulse">3 personas mirando</span>
              <VintedBadge compact />
            </div>
            <div className="display italic" style={{ fontSize: 18, lineHeight: 1.35, marginBottom: 14 }}>
              Te llevamos al listing en Vinted. Pagas con su <span style={{ color: 'var(--accent)' }}>Buyer Protection</span> — reembolso íntegro si no es como lo describimos.
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <button className="btn solid lg" onClick={handleReserve} disabled={j.sold}
                style={j.sold ? { opacity: 0.5, cursor: 'not-allowed' } : null}>
                {j.sold ? 'Re-homed' : 'Reservar 24 h'} {!j.sold && Icon.arrow()}
              </button>
              <button className="btn ghost" onClick={handleReserve} disabled={j.sold}>
                Ver en Vinted ↗
              </button>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: '18px 0 0', display: 'flex', flexDirection: 'column', gap: 8, fontSize: 12.5, opacity: 0.82 }}>
              {[
                'Pago seguro vía Vinted',
                'Envío gestionado y rastreado',
                'Devolución 14 días si no es como se describe',
                'Re-encerado gratis de por vida',
              ].map(x => (
                <li key={x} style={{ display: 'flex', gap: 9, alignItems: 'flex-start' }}>
                  <span style={{ marginTop: 6, width: 5, height: 5, background: 'var(--deep)', flex: 'none' }} />
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Trust strip */}
          <div style={{ marginTop: 22, display: 'flex', justifyContent: 'space-between', opacity: 0.65 }}>
            <span className="eyebrow">3 mirando</span>
            <span className="eyebrow">2 en cesta</span>
            <span className="eyebrow">11 favoritos</span>
          </div>

          <Filet color="var(--leather)" style={{ marginTop: 28 }} />

          {/* Add-ons */}
          <div style={{ marginTop: 22 }}>
            <div className="eyebrow" style={{ color: 'var(--leather)', marginBottom: 12 }}>Añadir al pedido (atelier)</div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
              {ATELIER_ADDONS.map(a => {
                const on = addons.has(a.id);
                return (
                  <li key={a.id} onClick={() => toggleAddon(a.id)}
                    style={{
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      padding: '12px 14px', border: '1px solid var(--line)',
                      background: on ? 'rgba(110,74,42,0.1)' : 'transparent',
                      cursor: 'pointer', transition: 'background 200ms',
                    }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13.5 }}>
                      <span className={'cb' + (on ? ' is-on' : '')} />
                      {a.label}
                    </span>
                    <span className="eyebrow" style={{ whiteSpace: 'nowrap' }}>
                      {a.free ? 'gratis' : ('+ €' + a.price)}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>
      </section>

      {/* Related */}
      <section style={{ padding: '20px 56px 90px' }}>
        <Filet color="var(--leather)" style={{ marginBottom: 40 }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 28 }}>
          <h2 className="display italic" style={{ fontSize: 42, lineHeight: 1, margin: 0 }}>From the same wardrobe.</h2>
          <button className="btn link" onClick={() => navigate('listing', { category: 'caballero', cut: j.cut })}>
            Ver toda la procedencia {Icon.arrow()}
          </button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 22 }}>
          {(related.length >= 4 ? related : moreFromWardrobe).map(jj => <ProductCard key={jj.id} j={jj} />)}
        </div>
      </section>
    </div>
  );
}

Object.assign(window, { Product });
