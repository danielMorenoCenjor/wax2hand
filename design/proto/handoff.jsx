// Final handoff to Vinted — a confirmation page that simulates the redirect
// then shows what comes next. Also tiny stub views for atelier + journal.

function Handoff() {
  const { cart, navigate } = useW2H();
  const [stage, setStage] = React.useState('preparing'); // preparing | redirected | done

  React.useEffect(() => {
    const t1 = setTimeout(() => setStage('redirected'), 1600);
    const t2 = setTimeout(() => setStage('done'), 4200);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  if (cart.length === 0) {
    return (
      <div className="view-fade" style={{ padding: '120px 56px', textAlign: 'center' }}>
        <div className="display italic" style={{ fontSize: 48 }}>Nada que entregar.</div>
        <p style={{ marginTop: 14, opacity: 0.7 }}>Tu cesta está vacía.</p>
        <button className="btn solid" onClick={() => navigate('listing', { category: 'caballero' })} style={{ marginTop: 24 }}>
          Volver al catálogo
        </button>
      </div>
    );
  }

  return (
    <div className="view-fade" style={{ background: 'var(--deep)', color: 'var(--ivory)', minHeight: 700, padding: '80px 56px' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <div className="eyebrow" style={{ opacity: 0.7, marginBottom: 22, color: '#d6c79c' }}>Paso IV · handoff</div>

        {stage === 'preparing' && (
          <>
            <h1 className="display italic" style={{ fontSize: 80, lineHeight: 0.95, margin: 0 }}>
              Preparando tus listings…
            </h1>
            <p style={{ fontSize: 18, lineHeight: 1.6, opacity: 0.85, maxWidth: 580, marginTop: 22 }}>
              Estamos abriendo {cart.length} {cart.length === 1 ? 'listing privado' : 'listings privados'} en
              Vinted con tu reserva. No cierres la pestaña.
            </p>
            <HandoffLoader />
          </>
        )}

        {stage === 'redirected' && (
          <>
            <h1 className="display italic" style={{ fontSize: 80, lineHeight: 0.95, margin: 0 }}>
              Te llevamos a Vinted…
            </h1>
            <p style={{ fontSize: 18, lineHeight: 1.6, opacity: 0.85, maxWidth: 580, marginTop: 22 }}>
              Ahora terminarás el pago dentro de Vinted, con tu cuenta {' '}
              <b style={{ fontStyle: 'italic' }}>@luciam_madrid</b>. Tu reserva
              caduca en 24 h.
            </p>
            <div style={{ marginTop: 36, padding: 28, border: '1px solid rgba(255,255,255,0.2)', maxWidth: 520, display: 'flex', gap: 18, alignItems: 'center' }}>
              <div style={{
                width: 64, height: 64, borderRadius: 999, border: '1px solid var(--ivory)',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flex: 'none',
                animation: 'spin 1.4s linear infinite',
              }}>
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="16" cy="16" r="13" />
                  <path d="M11 16l3.5 3.5L21 12" />
                </svg>
              </div>
              <div>
                <div className="eyebrow" style={{ opacity: 0.7, marginBottom: 4, color: '#d6c79c' }}>Redirigiendo</div>
                <div className="display italic" style={{ fontSize: 22 }}>vinted.es / curated / wax2hand / lot…</div>
              </div>
            </div>
            <style>{`@keyframes spin { from { transform: rotate(0); } to { transform: rotate(360deg); } }`}</style>
          </>
        )}

        {stage === 'done' && (
          <>
            <div style={{ display: 'flex', gap: 22, alignItems: 'center', marginBottom: 30 }}>
              <div style={{
                width: 72, height: 72, borderRadius: 999, border: '2px solid #d6c79c',
                color: '#d6c79c', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 18.5L15.5 25L28 12" />
                </svg>
              </div>
              <div>
                <div className="eyebrow" style={{ opacity: 0.7, color: '#d6c79c' }}>Reserva enviada</div>
                <div className="display italic" style={{ fontSize: 30 }}>Te esperamos en Vinted.</div>
              </div>
            </div>

            <h1 className="display italic" style={{ fontSize: 64, lineHeight: 1, margin: 0 }}>
              Lo que pasa ahora.
            </h1>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 30, marginTop: 40 }}>
              {[
                ['I.', 'Pagas en Vinted',
                  'Hemos abierto un listing privado para ti. Acabas el pago en su app con Buyer Protection. Recibirás un email con el enlace en 2 minutos.'],
                ['II.', 'Te llega a casa',
                  'Vinted gestiona el envío. 3 a 7 días desde Madrid. Te avisamos cuando salga del taller.'],
                ['III.', 'Aplicamos el atelier',
                  'Si añadiste bordado, embalaje o reparaciones, las hacemos antes de enviar. Te las cobramos en tu cuenta wax2hand.'],
              ].map(([n, t, d]) => (
                <div key={n} style={{ padding: 24, border: '1px solid rgba(255,255,255,0.18)' }}>
                  <div className="display italic" style={{ fontSize: 56, lineHeight: 0.9, color: '#d6c79c', marginBottom: 12 }}>{n}</div>
                  <div className="display italic" style={{ fontSize: 22, marginBottom: 8 }}>{t}</div>
                  <p style={{ fontSize: 13.5, lineHeight: 1.65, opacity: 0.85, margin: 0 }}>{d}</p>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 50, display: 'flex', gap: 14, alignItems: 'center' }}>
              <button className="btn solid dark lg">Ver mis pedidos</button>
              <button className="btn ghost dark" onClick={() => navigate('home')}>Volver al inicio</button>
            </div>

            <div style={{ marginTop: 50, paddingTop: 30, borderTop: '1px solid rgba(255,255,255,0.18)', display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontStyle: 'italic', opacity: 0.8 }}>
                "Nos vemos en cuarenta inviernos. Re-encerado siempre invitado por la casa."
              </span>
              <VintedBadge inverse compact />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function HandoffLoader() {
  // Animated three-step progress
  const [step, setStep] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setStep(s => Math.min(s + 1, 3)), 500);
    return () => clearInterval(t);
  }, []);
  const steps = [
    'Verificando reserva',
    'Generando listing privado',
    'Conectando con Vinted Buyer Protection',
  ];
  return (
    <ul style={{ listStyle: 'none', padding: 0, margin: '40px 0 0', display: 'flex', flexDirection: 'column', gap: 14 }}>
      {steps.map((s, i) => (
        <li key={s} style={{ display: 'flex', alignItems: 'center', gap: 14, opacity: i <= step ? 1 : 0.4 }}>
          <span style={{
            width: 22, height: 22, borderRadius: 999, border: '1px solid var(--ivory)',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flex: 'none',
            background: i < step ? 'var(--ivory)' : 'transparent',
            color: i < step ? 'var(--deep)' : 'var(--ivory)',
          }}>
            {i < step ? '✓' : (i === step ? <span style={{ display: 'inline-block', width: 5, height: 5, borderRadius: 999, background: 'var(--ivory)', animation: 'pulseOpacity 1s ease-in-out infinite' }} /> : '')}
          </span>
          <span className="display italic" style={{ fontSize: 20 }}>{s}{i === step && '…'}</span>
        </li>
      ))}
    </ul>
  );
}

// ── Atelier stub ──────────────────────────────────────────────────
function Atelier() {
  const { navigate } = useW2H();
  return (
    <div className="view-fade" style={{ padding: '80px 56px' }}>
      <div className="eyebrow" style={{ color: 'var(--leather)', marginBottom: 14 }}>El taller</div>
      <h1 className="display" style={{ fontSize: 76, lineHeight: 1, margin: 0 }}>
        Re-encerado <span style={{ fontStyle: 'italic' }}>by hand.</span>
      </h1>
      <p style={{ fontSize: 18, lineHeight: 1.65, maxWidth: 620, marginTop: 22, opacity: 0.85 }}>
        Tu chaqueta — la nuestra o la tuya — vuelve al taller en Madrid. Limpieza
        con cepillo, calor suave, una capa nueva de cera natural inglesa,
        costuras revisadas. En quince días, vestida para cuarenta inviernos más.
      </p>

      <section style={{ marginTop: 60, display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 50, alignItems: 'flex-start' }}>
        <Ph height={520} dark tone="#1f2a1c"
          label="atelier · hands brushing hot wax, copper pot, candle light" />
        <div>
          <h2 className="display italic" style={{ fontSize: 36, lineHeight: 1.1, margin: 0 }}>Servicios y tarifas.</h2>
          <ul style={{ listStyle: 'none', padding: 0, margin: '20px 0 0', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              ['Re-encerado completo', 'Lavado a cepillo + cera natural inglesa + planchado.', '38 €'],
              ['Re-encerado de mantenimiento', 'Sólo capa de cera. Para piezas que no necesitan más.', '22 €'],
              ['Reparación de costuras', 'Cosido a mano con hilo de algodón encerado.', 'desde 12 €'],
              ['Cambio de forro tartán', 'Tejido Northumberland · 4 semanas.', '65 €'],
              ['Bordado de iniciales', 'En interior de cuello.', '9 €'],
              ['Inspección + informe', 'Te decimos qué necesita tu pieza, sin compromiso.', 'gratis'],
            ].map(([n, d, p]) => (
              <li key={n} style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 18, padding: '14px 0', borderBottom: '1px solid var(--line)' }}>
                <div>
                  <div className="display italic" style={{ fontSize: 22 }}>{n}</div>
                  <div style={{ fontSize: 13, opacity: 0.7, marginTop: 2 }}>{d}</div>
                </div>
                <div className="eyebrow" style={{ alignSelf: 'center' }}>{p}</div>
              </li>
            ))}
          </ul>
          <div style={{ marginTop: 28, display: 'flex', gap: 12 }}>
            <button className="btn solid">Reservar plaza</button>
            <button className="btn ghost" onClick={() => navigate('home')}>Volver al inicio</button>
          </div>
        </div>
      </section>
    </div>
  );
}

// ── Journal stub ──────────────────────────────────────────────────
function Journal() {
  const { navigate } = useW2H();
  const posts = [
    { tag: 'Field guide', t: 'How to date a Sylkoil jacket', meta: '6 min · Nov 2026', tone: '#5a6a3e' },
    { tag: 'Diario',     t: 'Re-waxing in candle-light',     meta: '4 min · Nov 2026', tone: '#3d2c1e' },
    { tag: 'Reportaje',  t: 'Eight days on the Hartwood estate', meta: '12 fotos · 8 min · Oct 2026', tone: '#2f3d2a' },
    { tag: 'Procedencia',t: 'The story behind Lot 09',        meta: '5 min · Sep 2026', tone: '#5a3a22' },
    { tag: 'Cómo',       t: 'Encerar tu Barbour-like en casa', meta: '8 min · Sep 2026', tone: '#6a4a2a' },
    { tag: 'Reseña',     t: 'The dog beater of Lancashire',   meta: '7 min · Aug 2026', tone: '#3a2818' },
  ];
  return (
    <div className="view-fade" style={{ padding: '80px 56px' }}>
      <div className="eyebrow" style={{ color: 'var(--leather)', marginBottom: 14 }}>El diario</div>
      <h1 className="display" style={{ fontSize: 76, lineHeight: 1, margin: 0 }}>
        From the bench, <span style={{ fontStyle: 'italic' }}>from the field.</span>
      </h1>
      <p style={{ fontSize: 17, lineHeight: 1.65, maxWidth: 620, marginTop: 18, opacity: 0.85 }}>
        Lo que aprendemos en el taller, en las subastas de finca y en cada chaqueta que pasa por nuestras manos.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28, rowGap: 50, marginTop: 50 }}>
        {posts.map((p, i) => (
          <article key={i} className="card" onClick={() => navigate('home')}>
            <Ph height={300} tone={p.tone} dark label={'journal · ' + p.tag.toLowerCase()} />
            <div className="eyebrow" style={{ marginTop: 16, color: 'var(--leather)' }}>{p.tag}</div>
            <h3 className="display italic" style={{ fontSize: 26, lineHeight: 1.2, margin: '6px 0 8px' }}>{p.t}</h3>
            <div className="eyebrow" style={{ opacity: 0.55, fontSize: 10 }}>{p.meta}</div>
          </article>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { Handoff, Atelier, Journal });
