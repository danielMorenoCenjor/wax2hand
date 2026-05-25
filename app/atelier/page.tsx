import Link from 'next/link';
import { Placeholder } from '@/components/Placeholder';
import { Filet } from '@/components/Filet';

export const metadata = { title: 'El oficio · wax2hand' };

export default function AtelierPage() {
  return (
    <div className="view-fade">
      <section style={{ padding: '60px 56px 30px' }}>
        <div className="eyebrow" style={{ color: 'var(--leather)', marginBottom: 14 }}>
          El oficio
        </div>
        <h1 className="display" style={{ fontSize: 72, lineHeight: 1, margin: 0 }}>
          Re-encerado, <span style={{ fontStyle: 'italic' }}>a mano</span>.
        </h1>
        <p style={{ fontSize: 17, lineHeight: 1.65, marginTop: 22, maxWidth: 640, opacity: 0.85 }}>
          Toda Barbour que pasa por nuestras manos se inspecciona, se limpia y se re-encera si su estado lo
          pide. Sin atajos, sin productos sintéticos: cera natural inglesa, calor suave y cepillo de crin.
        </p>
      </section>

      <section style={{ padding: '20px 56px 60px' }}>
        <Placeholder height={420} dark tone="#0f1610" label="atelier · hot wax, horsehair brush, kraft paper" />
      </section>

      <section style={{ padding: '0 56px 80px' }}>
        <Filet color="var(--leather)" style={{ marginBottom: 32 }} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 36 }}>
          {[
            ['Inspección', 'Cada chaqueta abierta. Costuras, forro, cremalleras, encerado.'],
            ['Limpieza', 'Cepillado en seco. Nada de lavadora — sería la muerte del wax.'],
            ['Re-encerado', 'Capa de cera natural, calor controlado, secado lento.'],
            ['Reparación', 'Pequeños zurcidos, parches a mano si la pieza lo pide.'],
          ].map(([t, d]) => (
            <div key={t} style={{ borderTop: '1px solid var(--line)', paddingTop: 16 }}>
              <div className="eyebrow" style={{ marginBottom: 8, color: 'var(--leather)' }}>
                {t}
              </div>
              <p style={{ fontSize: 14, lineHeight: 1.65, margin: 0, opacity: 0.85 }}>{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        style={{
          background: 'var(--deep)',
          color: 'var(--ivory)',
          padding: '80px 56px',
          textAlign: 'center',
        }}
      >
        <div className="display italic" style={{ fontSize: 42, lineHeight: 1.1, maxWidth: 680, margin: '0 auto' }}>
          ¿Tienes una Barbour que descansa olvidada?
        </div>
        <p style={{ marginTop: 16, opacity: 0.85, maxWidth: 520, margin: '16px auto 0' }}>
          La inspeccionamos sin compromiso, la valoramos y la incluimos en el archivo si tú quieres.
        </p>
        <Link href="/about" className="btn solid dark" style={{ marginTop: 28, display: 'inline-flex' }}>
          Cómo funciona
        </Link>
      </section>
    </div>
  );
}
