// Home view — clickable hero, categories, recent grid, atelier, vinted explainer

function Home() {
  const { navigate } = useW2H();
  return (
    <div className="view-fade">
      {/* HERO */}
      <section style={{ position: 'relative', height: 720, cursor: 'pointer' }}
        onClick={() => navigate('listing', { category: 'caballero' })}>
        <Ph height={720} tone="#6e5a3a" dark
          label="hero · model in re-waxed olive jacket, gun dog at heel, north yorkshire moorland, low fog, 35mm" />
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
          padding: '0 72px 70px',
          background: 'linear-gradient(180deg, rgba(15,18,12,0) 0%, rgba(15,18,12,0) 50%, rgba(15,18,12,0.55) 100%)',
          color: 'var(--ivory)',
        }}>
          <div style={{ maxWidth: 680 }}>
            <div className="eyebrow" style={{ opacity: 0.85, marginBottom: 22 }}>Autumn / Winter — Lot N°08</div>
            <h1 style={{
              fontFamily: 'var(--display)', fontStyle: 'italic', fontWeight: 400,
              fontSize: 86, lineHeight: 0.98, margin: 0, letterSpacing: '-0.02em',
            }}>
              Worn-in.<br />
              Re-loved.<br />
              <span style={{ fontStyle: 'normal' }}>Sold on.</span>
            </h1>
            <p style={{
              fontFamily: 'var(--body)', fontSize: 17, lineHeight: 1.6,
              maxWidth: 500, marginTop: 26, opacity: 0.92,
            }}>
              A curated archive of pre-loved wax jackets — inspected, reproofed
              where it matters, and quietly listed on Vinted. Forty years of
              English weather, ready for forty more.
            </p>
            <div style={{ display: 'flex', gap: 12, marginTop: 32 }}
              onClick={(e) => e.stopPropagation()}>
              <button className="btn solid dark lg"
                onClick={() => navigate('listing', { category: 'caballero' })}>
                Shop the wax archive {Icon.arrow()}
              </button>
              <button className="btn ghost dark lg"
                onClick={() => navigate('atelier')}>
                Cómo funciona
              </button>
            </div>
          </div>
        </div>
        <div className="mono" style={{
          position: 'absolute', top: 26, right: 32, color: 'var(--ivory)', opacity: 0.85,
          fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', textAlign: 'right',
        }}>
          <div>N°08 / XII</div>
          <div>Curated 11.2026</div>
          <div>33 lots · 12 sold</div>
        </div>
      </section>

      {/* Provenance strip */}
      <section style={{
        padding: '36px 56px',
        borderBottom: '1px solid var(--line)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 32,
      }}>
        {[
          ['I.', 'Hand-inspected', 'Cada chaqueta abierta, costuras revisadas, encerado evaluado.'],
          ['II.', 'Re-proofed', 'Re-encerado en taller cuando el estado lo pide.'],
          ['III.', 'Listed on Vinted', 'Te enviamos al listing. Pagas y envías por su sistema.'],
        ].map(([n, t, d]) => (
          <div key={n} style={{ flex: 1, paddingRight: 24, borderRight: '1px solid var(--line)' }}>
            <div className="display italic" style={{ fontSize: 22, color: 'var(--leather)', marginBottom: 4 }}>{n}</div>
            <div className="eyebrow" style={{ marginBottom: 6 }}>{t}</div>
            <div style={{ fontSize: 12.5, lineHeight: 1.55, opacity: 0.75 }}>{d}</div>
          </div>
        ))}
        <div style={{ flex: 'none' }}><VintedBadge /></div>
      </section>

      {/* Shop by cut — categories */}
      <section style={{ padding: '90px 56px 70px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 36 }}>
          <div>
            <div className="eyebrow" style={{ marginBottom: 10, color: 'var(--leather)' }}>Por silueta</div>
            <h2 className="display italic" style={{ fontSize: 54, lineHeight: 1, margin: 0 }}>Shop by cut.</h2>
          </div>
          <button className="btn link" onClick={() => navigate('listing', { category: 'caballero' })}>
            Ver toda la archive {Icon.arrow()}
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22 }}>
          {[
            { name: 'The Beaufort', cut: 'Hip-length · field', count: '14 lots', tone: '#5a4a32', filter: 'Beaufort' },
            { name: 'The Bedale',   cut: 'Short · riding',     count: '9 lots',  tone: '#3d2c1e', filter: 'Bedale' },
            { name: 'The Border',   cut: 'Long · estate',      count: '10 lots', tone: '#6e5a3a', filter: 'Border' },
          ].map((c) => (
            <div key={c.name} className="card"
              onClick={() => navigate('listing', { category: 'caballero', cut: c.filter })}>
              <div className="card-img" style={{ position: 'relative' }}>
                <Ph height={440} tone={c.tone} dark
                  label={'product · ' + c.name.toLowerCase() + ' on stand, ivory backdrop, sidelight'} />
                <div className="card-overlay">
                  <span className="eyebrow">Ver {c.count} →</span>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 16 }}>
                <div>
                  <div className="display italic" style={{ fontSize: 28, lineHeight: 1.1 }}>{c.name}</div>
                  <div style={{ fontSize: 13, opacity: 0.7, marginTop: 3 }}>{c.cut}</div>
                </div>
                <div className="eyebrow" style={{ opacity: 0.7 }}>{c.count}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div style={{ padding: '0 56px' }}><Filet color="var(--leather)" /></div>

      {/* Recently re-homed — 4 product cards */}
      <section style={{ padding: '70px 56px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 32 }}>
          <div>
            <div className="eyebrow" style={{ marginBottom: 10, color: 'var(--leather)' }}>Lot 24 · noviembre</div>
            <h2 className="display italic" style={{ fontSize: 46, lineHeight: 1, margin: 0 }}>Recently re-homed.</h2>
          </div>
          <button className="btn link" onClick={() => navigate('listing', { category: 'caballero' })}>
            Ver los 33 lots {Icon.arrow()}
          </button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 22 }}>
          {JACKETS.slice(0, 4).map(j => <ProductCard key={j.id} j={j} />)}
        </div>
      </section>

      {/* Re-encerado service */}
      <section style={{
        background: 'var(--deep)', color: 'var(--ivory)',
        padding: '100px 56px', display: 'grid', gridTemplateColumns: '1fr 1.1fr', gap: 60,
      }}>
        <Ph height={520} dark tone="#0f1610"
          label="atelier · hands brushing hot wax onto jacket, candle-lit workshop, slow shutter" />
        <div style={{ alignSelf: 'center' }}>
          <div className="eyebrow" style={{ marginBottom: 16, opacity: 0.7 }}>El servicio</div>
          <h2 className="display italic" style={{ fontSize: 60, lineHeight: 1, margin: 0 }}>
            Re-encerado<br /><span style={{ fontStyle: 'normal' }}>by hand.</span>
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.65, marginTop: 26, maxWidth: 500, opacity: 0.92 }}>
            Tu chaqueta — la nuestra o la tuya — vuelve al taller. Limpieza
            con cepillo, calor suave, capa nueva de cera natural inglesa,
            costuras revisadas. Vestida para cuarenta inviernos más.
          </p>
          <ul style={{ listStyle: 'none', padding: 0, margin: '28px 0', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              ['Re-encerado completo', 'Desde 38 €'],
              ['Reparación de costuras', 'Desde 12 €'],
              ['Cambio de forro cuadriculado', 'Desde 65 €'],
              ['Bordado de iniciales', 'Desde 9 €'],
            ].map(([n, p]) => (
              <li key={n} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--line-d)', paddingBottom: 9, fontSize: 15 }}>
                <span>{n}</span>
                <span className="eyebrow" style={{ opacity: 0.85 }}>{p}</span>
              </li>
            ))}
          </ul>
          <button className="btn solid dark" onClick={() => navigate('atelier')}>
            Reservar plaza en el taller {Icon.arrow()}
          </button>
        </div>
      </section>

      {/* About + Vinted explainer */}
      <section style={{ padding: '110px 56px', textAlign: 'center', maxWidth: 920, margin: '0 auto' }}>
        <div className="eyebrow" style={{ marginBottom: 22, color: 'var(--leather)' }}>Nuestro oficio</div>
        <h2 className="display" style={{ fontSize: 54, lineHeight: 1.12, margin: 0, fontStyle: 'italic' }}>
          We do not own a warehouse.<br />
          <span style={{ fontStyle: 'normal' }}>We keep a wardrobe.</span>
        </h2>
        <p style={{ fontSize: 17, lineHeight: 1.7, marginTop: 28, maxWidth: 680, margin: '28px auto 0', opacity: 0.85 }}>
          Each wax jacket is sourced from estate sales, country auctions and
          the wardrobes of retired gamekeepers across the British Isles. We
          inspect, mend, re-wax — and then list on Vinted so that you buy with
          their guarantee, shipping, and dispute protection.
          <br /><br />
          Think of us as the curator. <b style={{ fontWeight: 600 }}>Vinted is the shopfront.</b>
        </p>
        <div style={{ marginTop: 36, display: 'flex', justifyContent: 'center', gap: 14 }}>
          <button className="btn solid" onClick={() => navigate('atelier')}>Cómo compras una pieza</button>
          <button className="btn ghost">¿Vendes la tuya?</button>
        </div>
      </section>

      {/* Newsletter */}
      <NewsletterBlock />
    </div>
  );
}

function NewsletterBlock() {
  const { showToast } = useW2H();
  const [email, setEmail] = React.useState('');
  const [done, setDone] = React.useState(false);

  function submit(e) {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      showToast('Email no válido');
      return;
    }
    setDone(true);
    showToast('Suscrito. Bienvenido a la libreta.');
    setTimeout(() => { setDone(false); setEmail(''); }, 4000);
  }

  return (
    <section style={{
      background: 'var(--leather)', color: 'var(--ivory)',
      padding: '80px 56px', display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 70, alignItems: 'center',
    }}>
      <div>
        <div style={{ fontFamily: 'var(--display)', fontStyle: 'italic', fontSize: 13, opacity: 0.85, marginBottom: 8 }}>Letter</div>
        <h2 className="display italic" style={{ fontSize: 48, lineHeight: 1.05, margin: 0 }}>
          One letter a month.<br />
          Never about sales.
        </h2>
      </div>
      <div>
        <p style={{ fontSize: 15, lineHeight: 1.65, opacity: 0.92, marginTop: 0 }}>
          New lots, found-in-the-pocket stories, taller diaries from the
          re-waxing bench. Unsubscribe with a single shrug.
        </p>
        {!done ? (
          <form onSubmit={submit} style={{ display: 'flex', gap: 0, marginTop: 20, borderBottom: '1px solid var(--ivory)' }}>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@hartwood.co"
              style={{
                flex: 1, background: 'transparent', border: 'none', outline: 'none',
                color: 'var(--ivory)', fontFamily: 'var(--body)', fontSize: 16, padding: '12px 0',
              }} />
            <button type="submit" style={{
              background: 'transparent', border: 'none', color: 'var(--ivory)',
              fontFamily: 'var(--nav)', fontSize: 11, letterSpacing: '0.22em',
              textTransform: 'uppercase', padding: '12px 0 12px 20px', cursor: 'pointer',
            }}>Suscribir →</button>
          </form>
        ) : (
          <div className="display italic" style={{ fontSize: 22, marginTop: 24 }}>
            Hecho. Te escribimos a {email}.
          </div>
        )}
      </div>
    </section>
  );
}

Object.assign(window, { Home, NewsletterBlock });
