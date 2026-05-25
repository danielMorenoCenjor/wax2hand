import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getJacket, getJackets } from '@/lib/data';
import { Gallery } from '@/components/Gallery';
import { Condition } from '@/components/Condition';
import { VintedBadge } from '@/components/VintedBadge';
import { Filet } from '@/components/Filet';
import { Icon } from '@/components/Icon';
import { ProductCard } from '@/components/ProductCard';

export const revalidate = 3600;

export async function generateStaticParams() {
  const list = await getJackets();
  return list.map((j) => ({ id: j.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const j = await getJacket(id);
  if (!j) return { title: 'No encontrada · wax2hand' };
  return {
    title: `${j.name} · wax2hand`,
    description: j.description?.slice(0, 180) || `${j.brand} · ${j.size || ''}`,
    openGraph: { images: j.images.slice(0, 1) },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const jacket = await getJacket(id);
  if (!jacket) notFound();

  const all = await getJackets();
  const related = all.filter((x) => x.id !== jacket.id).slice(0, 4);
  const isSold = jacket.status === 'sold';

  return (
    <div className="view-fade">
      {/* breadcrumb */}
      <div style={{ padding: '20px 56px', borderBottom: '1px solid var(--line)' }}>
        <div className="eyebrow" style={{ display: 'flex', gap: 10, opacity: 0.75, flexWrap: 'wrap' }}>
          <Link href="/">Inicio</Link>
          <span>›</span>
          <Link href="/jackets">Wax jackets</Link>
          <span>›</span>
          <span style={{ color: 'var(--ink)' }}>
            Lot {jacket.lot} · {jacket.name}
          </span>
        </div>
      </div>

      <section
        style={{
          padding: '40px 56px 60px',
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) minmax(360px, 460px)',
          gap: 50,
          alignItems: 'flex-start',
        }}
      >
        {/* Gallery */}
        <div>
          <Gallery images={jacket.images} alt={jacket.name} />

          {/* Description */}
          {jacket.description && (
            <div
              style={{
                marginTop: 50,
                padding: 28,
                border: '1px solid var(--line)',
                background: 'rgba(110,74,42,0.05)',
              }}
            >
              <div className="eyebrow" style={{ color: 'var(--leather)', marginBottom: 10 }}>
                Notas del vendedor
              </div>
              <p style={{ fontSize: 15, lineHeight: 1.65, margin: 0, whiteSpace: 'pre-wrap' }}>
                {jacket.description}
              </p>
            </div>
          )}

          {/* Detail blocks */}
          <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 32 }}>
            {[
              ['Marca', jacket.brand],
              ['Talla', jacket.size || '—'],
              ['Condición', jacket.condition || '—'],
              ['Vendedor', jacket.sellerName || jacket.sellerId],
            ].map(([t, d]) => (
              <div key={t} style={{ borderTop: '1px solid var(--line)', paddingTop: 16 }}>
                <div className="eyebrow" style={{ marginBottom: 9, color: 'var(--leather)' }}>
                  {t}
                </div>
                <p style={{ fontSize: 14, lineHeight: 1.65, margin: 0, opacity: 0.85 }}>{d}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Buy column */}
        <aside style={{ position: 'sticky', top: 80 }}>
          <div className="eyebrow" style={{ color: 'var(--leather)', marginBottom: 10 }}>
            Lot N° {jacket.lot} · {jacket.brand}
          </div>
          <h1 className="display" style={{ fontSize: 46, lineHeight: 1.02, margin: 0 }}>
            {jacket.name}
          </h1>

          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: 12,
              marginTop: 22,
              flexWrap: 'wrap',
            }}
          >
            <span className="display" style={{ fontSize: 42, lineHeight: 1 }}>
              {jacket.currency}
              {jacket.price.toFixed(0)}
            </span>
          </div>
          <div className="eyebrow" style={{ opacity: 0.65, marginTop: 8 }}>
            Envío y pago gestionados por Vinted
          </div>

          <div style={{ marginTop: 22, display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
            <Condition level={jacket.condition} />
            <span style={{ opacity: 0.5 }}>·</span>
            <span className="display italic" style={{ fontSize: 16 }}>
              Pieza única — 1 de 1
            </span>
          </div>

          {/* Vinted CTA card */}
          <div
            style={{
              marginTop: 24,
              padding: 22,
              border: '1px solid var(--deep)',
              background: 'rgba(0,0,0,0.04)',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 12,
              }}
            >
              <span className="eyebrow" style={{ color: 'var(--leather)' }}>
                Vía Vinted
              </span>
              <VintedBadge compact />
            </div>
            <div className="display italic" style={{ fontSize: 18, lineHeight: 1.35, marginBottom: 14 }}>
              Te llevamos al listing en Vinted. Pagas con su{' '}
              <span style={{ color: 'var(--accent)' }}>Buyer Protection</span> — reembolso íntegro si no es
              como se describe.
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <a
                href={jacket.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn solid lg"
                aria-disabled={isSold}
                style={isSold ? { opacity: 0.5, pointerEvents: 'none' } : undefined}
              >
                {isSold ? 'Re-homed' : 'Ver en Vinted'} {!isSold && <Icon.arrow />}
              </a>
              {jacket.sellerUrl && (
                <a
                  href={jacket.sellerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn ghost"
                >
                  Ver el perfil del vendedor ↗
                </a>
              )}
            </div>
            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: '18px 0 0',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                fontSize: 12.5,
                opacity: 0.82,
              }}
            >
              {['Pago seguro vía Vinted', 'Envío gestionado y rastreado', 'Devolución 14 días si no es como se describe'].map(
                (x) => (
                  <li key={x} style={{ display: 'flex', gap: 9, alignItems: 'flex-start' }}>
                    <span style={{ marginTop: 6, width: 5, height: 5, background: 'var(--deep)', flex: 'none' }} />
                    <span>{x}</span>
                  </li>
                ),
              )}
            </ul>
          </div>

          <Filet color="var(--leather)" style={{ marginTop: 28 }} />

          <p style={{ fontSize: 12.5, lineHeight: 1.6, marginTop: 18, opacity: 0.75 }}>
            <i>wax2hand</i> recopila listings de Barbour publicados en Vinted por curadores de confianza. No
            procesamos pagos. La compra, el envío y la atención al cliente los gestiona Vinted directamente.
          </p>
        </aside>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section style={{ padding: '20px 56px 90px' }}>
          <Filet color="var(--leather)" style={{ marginBottom: 40 }} />
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              marginBottom: 28,
            }}
          >
            <h2 className="display italic" style={{ fontSize: 42, lineHeight: 1, margin: 0 }}>
              También en el archivo.
            </h2>
            <Link href="/jackets" className="btn link">
              Ver todo <Icon.arrow />
            </Link>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: 22,
            }}
          >
            {related.map((jj) => (
              <ProductCard key={jj.id} jacket={jj} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
