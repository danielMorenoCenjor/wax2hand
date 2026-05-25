import Link from 'next/link';
import { getJackets } from '@/lib/data';
import { ProductCard } from '@/components/ProductCard';
import { Placeholder } from '@/components/Placeholder';
import { VintedBadge } from '@/components/VintedBadge';
import { Filet } from '@/components/Filet';
import { Icon } from '@/components/Icon';

export const revalidate = 3600;

export default async function HomePage() {
  const jackets = await getJackets();
  const available = jackets.filter((j) => j.status !== 'sold');
  const recent = available.slice(0, 4);

  return (
    <div className="view-fade">
      {/* Provenance strip */}
      <section
        style={{
          padding: '36px 56px',
          borderBottom: '1px solid var(--line)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 32,
          flexWrap: 'wrap',
        }}
      >
        {[
          ['I.', 'Hand-inspected', 'Cada chaqueta abierta, costuras revisadas, encerado evaluado.'],
          ['II.', 'Re-proofed', 'Re-encerado en taller cuando el estado lo pide.'],
          ['III.', 'Listed on Vinted', 'Te enviamos al listing. Pagas y envías por su sistema.'],
        ].map(([n, t, d]) => (
          <div
            key={n}
            style={{
              flex: '1 1 220px',
              paddingRight: 24,
              borderRight: '1px solid var(--line)',
            }}
          >
            <div className="display italic" style={{ fontSize: 22, color: 'var(--leather)', marginBottom: 4 }}>
              {n}
            </div>
            <div className="eyebrow" style={{ marginBottom: 6 }}>
              {t}
            </div>
            <div style={{ fontSize: 12.5, lineHeight: 1.55, opacity: 0.75 }}>{d}</div>
          </div>
        ))}
        <div style={{ flex: 'none' }}>
          <VintedBadge />
        </div>
      </section>

      {/* Recently re-homed */}
      <section style={{ padding: '90px 56px 70px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            marginBottom: 36,
            gap: 16,
            flexWrap: 'wrap',
          }}
        >
          <div>
            <div className="eyebrow" style={{ marginBottom: 10, color: 'var(--leather)' }}>
              Últimas piezas
            </div>
            <h2 className="display italic" style={{ fontSize: 46, lineHeight: 1, margin: 0 }}>
              Recently inspected.
            </h2>
          </div>
          <Link href="/jackets" className="btn link">
            Ver los {available.length} lots <Icon.arrow />
          </Link>
        </div>
        {recent.length > 0 ? (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: 22,
            }}
          >
            {recent.map((j) => (
              <ProductCard key={j.id} jacket={j} />
            ))}
          </div>
        ) : (
          <EmptyCatalogue />
        )}
      </section>

      <div style={{ padding: '0 56px' }}>
        <Filet color="var(--leather)" />
      </div>

      {/* Re-encerado service */}
      <section
        style={{
          background: 'var(--deep)',
          color: 'var(--ivory)',
          padding: '100px 56px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 60,
        }}
      >
        <Placeholder height={520} dark tone="#0f1610" label="atelier · hot wax, candle-lit workshop" />
        <div style={{ alignSelf: 'center' }}>
          <div className="eyebrow" style={{ marginBottom: 16, opacity: 0.7 }}>
            El servicio
          </div>
          <h2 className="display italic" style={{ fontSize: 60, lineHeight: 1, margin: 0 }}>
            Re-encerado
            <br />
            <span style={{ fontStyle: 'normal' }}>by hand.</span>
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.65, marginTop: 26, maxWidth: 500, opacity: 0.92 }}>
            Tu Barbour — la nuestra o la tuya — vuelve al taller. Limpieza con cepillo, calor suave, capa nueva
            de cera natural inglesa, costuras revisadas. Vestida para cuarenta inviernos más.
          </p>
          <Link href="/atelier" className="btn solid dark" style={{ marginTop: 28, display: 'inline-flex' }}>
            Sobre el oficio <Icon.arrow />
          </Link>
        </div>
      </section>

      {/* About */}
      <section style={{ padding: '110px 56px', textAlign: 'center', maxWidth: 920, margin: '0 auto' }}>
        <div className="eyebrow" style={{ marginBottom: 22, color: 'var(--leather)' }}>
          Nuestro oficio
        </div>
        <h2
          className="display"
          style={{ fontSize: 54, lineHeight: 1.12, margin: 0, fontStyle: 'italic' }}
        >
          We do not own a warehouse.
          <br />
          <span style={{ fontStyle: 'normal' }}>We keep a wardrobe.</span>
        </h2>
        <p
          style={{
            fontSize: 17,
            lineHeight: 1.7,
            maxWidth: 680,
            margin: '28px auto 0',
            opacity: 0.85,
          }}
        >
          Cada Barbour viene de ventas de finca, subastas de campo y armarios de gamekeepers retirados. La
          inspeccionamos, la zurcimos, la re-enceramos — y luego la publicamos en Vinted para que compres con
          su garantía, su envío y su protección al comprador.
          <br />
          <br />
          Piénsanos como el curador.{' '}
          <b style={{ fontWeight: 600 }}>Vinted es el escaparate.</b>
        </p>
      </section>
    </div>
  );
}

function EmptyCatalogue() {
  return (
    <div
      style={{
        padding: '80px 40px',
        textAlign: 'center',
        border: '1px dashed var(--line)',
        background: 'rgba(110,74,42,0.05)',
      }}
    >
      <div className="display italic" style={{ fontSize: 32 }}>
        El archivo está vacío.
      </div>
      <p style={{ marginTop: 14, opacity: 0.7, maxWidth: 480, margin: '14px auto 0' }}>
        Configura <code>VINTED_USERS</code> en <code>.env.local</code> y ejecuta <code>npm run sync</code>{' '}
        para traer las chaquetas desde Vinted.
      </p>
    </div>
  );
}

