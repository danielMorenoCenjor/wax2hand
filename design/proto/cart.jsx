// Mini cart — slide-in drawer with line items, addons toggling, totals

function CartDrawer() {
  const { cart, drawer, setDrawer, removeFromCart, toggleAddon, navigate } = useW2H();
  if (!drawer) return null;

  const subtotal = cart.reduce((s, it) => s + getJacket(it.lotId).price, 0);
  const addonTotal = cart.reduce((s, it) => {
    return s + it.addons.reduce((a, id) => {
      const ad = ATELIER_ADDONS.find(x => x.id === id);
      return a + (ad && !ad.free ? ad.price : 0);
    }, 0);
  }, 0);

  return (
    <>
      <div className="drawer-back" onClick={() => setDrawer(false)} />
      <aside className="drawer">
        {/* header */}
        <div style={{ padding: '24px 28px', borderBottom: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div className="eyebrow" style={{ color: 'var(--leather)' }}>Tu cesta · reservas</div>
            <div className="display italic" style={{ fontSize: 26, marginTop: 2 }}>
              {cart.length === 0 ? 'Vacía' : (cart.length + (cart.length === 1 ? ' lot' : ' lots'))}
            </div>
          </div>
          <button onClick={() => setDrawer(false)} style={{ padding: 6 }}>{Icon.close(20)}</button>
        </div>

        {/* contents */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px 28px' }}>
          {cart.length === 0 ? (
            <div style={{ padding: '60px 0', textAlign: 'center' }}>
              <div className="display italic" style={{ fontSize: 28, marginBottom: 12 }}>
                Aún no has reservado nada.
              </div>
              <p style={{ opacity: 0.7, fontSize: 14, lineHeight: 1.6, maxWidth: 280, margin: '0 auto 24px' }}>
                Cuando guardes una pieza, la reservamos 24 h sin coste mientras lo piensas.
              </p>
              <button className="btn ghost"
                onClick={() => { setDrawer(false); navigate('listing', { category: 'caballero' }); }}>
                Ver wax archive
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              {cart.map(item => {
                const j = getJacket(item.lotId);
                if (!j) return null;
                return (
                  <div key={item.lotId} style={{ display: 'grid', gridTemplateColumns: '110px 1fr', gap: 14 }}>
                    <Ph height={140} tone={TONES[j.tone].dark} dark label="" />
                    <div>
                      <div className="eyebrow" style={{ color: 'var(--leather)', fontSize: 10 }}>Lot N°{j.lot}</div>
                      <div className="display italic" style={{ fontSize: 20, lineHeight: 1.15 }}>{j.name}</div>
                      <div className="eyebrow" style={{ fontSize: 10, opacity: 0.7, marginTop: 4 }}>
                        {j.cut} · {item.size} · {j.tone}
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
                        <span className="display italic" style={{ fontSize: 22 }}>€{j.price}</span>
                        <button onClick={() => removeFromCart(item.lotId)}
                          className="eyebrow" style={{ opacity: 0.65, textDecoration: 'underline' }}>
                          Liberar
                        </button>
                      </div>

                      {/* addons compact */}
                      <div style={{ marginTop: 10, paddingTop: 10, borderTop: '1px dashed var(--line)' }}>
                        <div className="eyebrow" style={{ marginBottom: 6, opacity: 0.6, fontSize: 9 }}>Servicios atelier</div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                          {ATELIER_ADDONS.map(a => {
                            const on = item.addons.includes(a.id);
                            return (
                              <label key={a.id} onClick={() => toggleAddon(item.lotId, a.id)}
                                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                  cursor: 'pointer', fontSize: 12, opacity: on ? 1 : 0.65 }}>
                                <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                  <span className={'cb' + (on ? ' is-on' : '')} style={{ width: 11, height: 11 }} />
                                  {a.label.split(' (')[0]}
                                </span>
                                <span className="eyebrow" style={{ fontSize: 9 }}>{a.free ? 'free' : '+€' + a.price}</span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* footer */}
        {cart.length > 0 && (
          <div style={{ padding: '20px 28px 24px', borderTop: '1px solid var(--line)', background: 'var(--ivory-2)' }}>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 7, fontSize: 13.5 }}>
              <li style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontStyle: 'italic' }}>Subtotal {cart.length} {cart.length === 1 ? 'lot' : 'lots'} (Vinted)</span>
                <span>€{subtotal}</span>
              </li>
              <li style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontStyle: 'italic' }}>Servicios atelier (aquí)</span>
                <span>€{addonTotal}</span>
              </li>
              <li style={{ display: 'flex', justifyContent: 'space-between', opacity: 0.7 }}>
                <span style={{ fontStyle: 'italic' }}>Envío (Vinted)</span>
                <span>incluido</span>
              </li>
            </ul>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--line)' }}>
              <span className="eyebrow">Total</span>
              <span className="display italic" style={{ fontSize: 32 }}>€{subtotal + addonTotal}</span>
            </div>
            <button className="btn solid lg"
              style={{ width: '100%', marginTop: 16 }}
              onClick={() => { setDrawer(false); navigate('checkout'); }}>
              Continuar al handoff {Icon.arrow()}
            </button>
            <button className="btn link"
              style={{ width: '100%', marginTop: 6, justifyContent: 'center', opacity: 0.7 }}
              onClick={() => setDrawer(false)}>
              Seguir mirando
            </button>
          </div>
        )}
      </aside>
    </>
  );
}

// ─────────────────────────────────────────────────────────────
// Full-page checkout (the handoff page)
// ─────────────────────────────────────────────────────────────

function Checkout() {
  const { cart, navigate, removeFromCart, toggleAddon } = useW2H();

  // Form state
  const [name, setName] = React.useState('Lucía Martínez');
  const [email, setEmail] = React.useState('lucia.m@hotmail.com');
  const [vintedHandle, setVintedHandle] = React.useState('@luciam_madrid');
  const [city, setCity] = React.useState('Madrid, ES');

  if (cart.length === 0) {
    return (
      <div className="view-fade" style={{ padding: '120px 56px', textAlign: 'center' }}>
        <div className="display italic" style={{ fontSize: 56 }}>Sin reservas que cerrar.</div>
        <p style={{ marginTop: 14, opacity: 0.7, maxWidth: 420, margin: '14px auto 0' }}>
          Tu cesta está vacía — reserva alguna pieza primero para abrir el handoff a Vinted.
        </p>
        <button className="btn solid" style={{ marginTop: 30 }} onClick={() => navigate('listing', { category: 'caballero' })}>
          Ir al catálogo
        </button>
      </div>
    );
  }

  const subtotal = cart.reduce((s, it) => s + getJacket(it.lotId).price, 0);
  const addonTotal = cart.reduce((s, it) =>
    s + it.addons.reduce((a, id) => {
      const ad = ATELIER_ADDONS.find(x => x.id === id);
      return a + (ad && !ad.free ? ad.price : 0);
    }, 0), 0);

  return (
    <div className="view-fade">
      {/* Progress */}
      <div style={{ padding: '40px 56px 28px', borderBottom: '1px solid var(--line)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 0, justifyContent: 'center', flexWrap: 'nowrap' }}>
          {[
            ['I.', 'La cesta', true],
            ['II.', 'Atelier', true],
            ['III.', 'Datos', true],
            ['IV.', 'Handoff a Vinted', false],
          ].map(([n, t, done], i, arr) => (
            <React.Fragment key={t}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, opacity: done ? 1 : 0.5, flex: 'none' }}>
                <span style={{
                  width: 32, height: 32, borderRadius: 999, border: '1px solid var(--ink)',
                  background: done ? 'var(--deep)' : 'transparent',
                  color: done ? 'var(--ivory)' : 'var(--ink)',
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'var(--display)', fontStyle: 'italic', fontSize: 14,
                  flex: 'none',
                }}>{i + 1}</span>
                <div style={{ whiteSpace: 'nowrap' }}>
                  <div className="eyebrow" style={{ opacity: 0.6, fontSize: 10 }}>Paso {n}</div>
                  <div className="display italic" style={{ fontSize: 17, lineHeight: 1 }}>{t}</div>
                </div>
              </div>
              {i < arr.length - 1 && <div style={{ flex: 1, minWidth: 40, maxWidth: 80, height: 1, background: 'var(--ink)', opacity: 0.3, margin: '0 22px' }} />}
            </React.Fragment>
          ))}
        </div>
      </div>

      <section style={{ padding: '40px 56px 80px', display: 'grid', gridTemplateColumns: '1fr 460px', gap: 50, alignItems: 'flex-start' }}>
        <div>
          {/* Items */}
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 20 }}>
            <h2 className="display italic" style={{ fontSize: 36, lineHeight: 1, margin: 0 }}>
              Tu reserva — {cart.length} {cart.length === 1 ? 'lot' : 'lots'}.
            </h2>
            <span style={{ fontSize: 13, fontStyle: 'italic', opacity: 0.7 }}>
              Reservadas 24 h. Caducan: hoy, 22:18.
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {cart.map(item => {
              const j = getJacket(item.lotId);
              if (!j) return null;
              const itemAddonTotal = item.addons.reduce((a, id) => {
                const ad = ATELIER_ADDONS.find(x => x.id === id);
                return a + (ad && !ad.free ? ad.price : 0);
              }, 0);
              return (
                <div key={item.lotId} style={{
                  display: 'grid', gridTemplateColumns: '160px 1fr auto',
                  gap: 22, padding: 20, border: '1px solid var(--line)', background: 'rgba(110,74,42,0.04)',
                }}>
                  <Ph height={200} tone={TONES[j.tone].dark} dark label="" />
                  <div>
                    <div className="eyebrow" style={{ color: 'var(--leather)', marginBottom: 6 }}>Lot N° {j.lot}</div>
                    <h3 className="display italic" style={{ fontSize: 24, lineHeight: 1.15, margin: 0 }}>
                      {j.name} — {j.cut}, {j.year}
                    </h3>
                    <div className="eyebrow" style={{ marginTop: 8, opacity: 0.7, fontSize: 10, display: 'flex', gap: 12 }}>
                      <span>{item.size} / {j.sizeEU}</span><span>·</span>
                      <span>{j.tone}</span><span>·</span>
                      <span>Pieza única</span>
                    </div>
                    <div style={{ marginTop: 10 }}><Condition level={j.cond} /></div>

                    {item.addons.length > 0 && (
                      <div style={{ marginTop: 12, paddingTop: 10, borderTop: '1px dashed var(--line)' }}>
                        <div className="eyebrow" style={{ marginBottom: 6, opacity: 0.6, fontSize: 9 }}>Servicios añadidos</div>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 3, fontSize: 13, fontStyle: 'italic', opacity: 0.85 }}>
                          {item.addons.map(id => {
                            const ad = ATELIER_ADDONS.find(x => x.id === id);
                            if (!ad) return null;
                            return <li key={id}>— {ad.label.split(' (')[0]} {ad.free ? ' · gratis' : ' · +€' + ad.price}</li>;
                          })}
                        </ul>
                      </div>
                    )}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'space-between' }}>
                    <div className="display italic" style={{ fontSize: 28 }}>€{j.price}</div>
                    {itemAddonTotal > 0 && (
                      <div className="eyebrow" style={{ opacity: 0.6, fontSize: 9 }}>+€{itemAddonTotal} atelier</div>
                    )}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
                      <VintedBadge compact />
                      <button onClick={() => removeFromCart(item.lotId)} className="eyebrow"
                        style={{ opacity: 0.6, textDecoration: 'underline' }}>Liberar</button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Atelier services notice */}
          <div style={{
            marginTop: 36, padding: 22, border: '1px solid var(--line)',
            background: 'rgba(0,0,0,0.04)', display: 'flex', gap: 14, alignItems: 'flex-start',
          }}>
            <span style={{
              width: 22, height: 22, flex: 'none', borderRadius: 999, border: '1px solid var(--ink)',
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--display)', fontStyle: 'italic', fontSize: 13,
            }}>i</span>
            <p style={{ fontSize: 13.5, lineHeight: 1.65, margin: 0, opacity: 0.85 }}>
              Las chaquetas se pagan dentro de Vinted con su <b>Buyer Protection</b>.
              Los <b>servicios del atelier</b> (bordado, embalaje, reparaciones) se pagan
              aquí — son trabajo nuestro, no parte de la venta. Cuando recibamos la pieza,
              los aplicamos antes de reenviártela.
            </p>
          </div>

          {/* Your data */}
          <div style={{ marginTop: 50 }}>
            <h2 className="display italic" style={{ fontSize: 32, lineHeight: 1, margin: '0 0 18px' }}>Tus datos.</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
              {[
                ['Nombre', name, setName],
                ['Email', email, setEmail],
                ['Tu usuario en Vinted', vintedHandle, setVintedHandle],
                ['Ciudad', city, setCity],
              ].map(([l, v, set]) => (
                <div key={l}>
                  <div className="eyebrow" style={{ marginBottom: 4, opacity: 0.65 }}>{l}</div>
                  <input className="inp" value={v} onChange={e => set(e.target.value)} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky right */}
        <aside style={{ position: 'sticky', top: 80 }}>
          <div style={{ padding: 26, background: 'var(--deep)', color: 'var(--ivory)' }}>
            <div className="eyebrow" style={{ opacity: 0.75, marginBottom: 14, color: '#d6c79c' }}>Resumen</div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 9, fontSize: 14 }}>
              {cart.map(it => {
                const j = getJacket(it.lotId);
                return (
                  <li key={it.lotId} style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                    <span style={{ fontStyle: 'italic', minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{j.name}</span>
                    <span style={{ flex: 'none' }}>€{j.price}</span>
                  </li>
                );
              })}
              <li style={{ display: 'flex', justifyContent: 'space-between', opacity: 0.85 }}>
                <span style={{ fontStyle: 'italic' }}>Servicios atelier</span>
                <span>€{addonTotal}</span>
              </li>
              <li style={{ display: 'flex', justifyContent: 'space-between', opacity: 0.85 }}>
                <span style={{ fontStyle: 'italic' }}>Envío (Vinted)</span>
                <span>incluido</span>
              </li>
            </ul>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 20, paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.22)' }}>
              <span className="eyebrow" style={{ color: '#d6c79c' }}>Total a pagar en Vinted</span>
              <span className="display italic" style={{ fontSize: 36, lineHeight: 1 }}>€{subtotal}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, fontSize: 12, opacity: 0.75 }}>
              <span>+ servicios atelier</span>
              <span>€{addonTotal} — aquí</span>
            </div>

            <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <button className="btn solid dark lg" style={{ width: '100%' }}
                onClick={() => navigate('handoff')}>
                Ir a Vinted para pagar {Icon.arrow()}
              </button>
              <button className="btn ghost dark" style={{ width: '100%' }}
                onClick={() => navigate('listing', { category: 'caballero' })}>
                Seguir mirando
              </button>
            </div>

            <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.2)', fontSize: 12.5, lineHeight: 1.6, opacity: 0.85 }}>
              <b className="display italic" style={{ fontWeight: 500, fontSize: 15 }}>Qué ocurre ahora</b><br />
              Te abrimos un listing en Vinted por cada chaqueta. Pagas dentro
              con Buyer Protection. Ellos te envían. Cuando confirmes recepción,
              te abonamos los servicios del atelier en tu cuenta wax2hand.
            </div>
          </div>

          {/* Trust strip */}
          <div style={{ marginTop: 20, padding: '16px 20px', border: '1px solid var(--line)', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              ['Buyer Protection de Vinted', 'Reembolso completo si no es como se describe.'],
              ['Devoluciones 14 días', 'Vía Vinted, sin coste.'],
              ['Re-encerado de por vida', 'Cada dos inviernos, en nuestro taller.'],
            ].map(([t, d]) => (
              <div key={t} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <span style={{ color: 'var(--deep)', marginTop: 1 }}>{Icon.check(17)}</span>
                <div>
                  <div className="display italic" style={{ fontSize: 14, lineHeight: 1.2 }}>{t}</div>
                  <div style={{ fontSize: 12, opacity: 0.7, marginTop: 1 }}>{d}</div>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </section>
    </div>
  );
}

Object.assign(window, { CartDrawer, Checkout });
