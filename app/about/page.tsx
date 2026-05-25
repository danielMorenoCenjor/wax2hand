import Link from 'next/link';
import { VintedBadge } from '@/components/VintedBadge';
import { Filet } from '@/components/Filet';

export const metadata = { title: 'Cómo funciona · wax2hand' };

export default function AboutPage() {
  return (
    <div className="view-fade">
      <section style={{ padding: '70px 56px 30px', maxWidth: 900, margin: '0 auto' }}>
        <div className="eyebrow" style={{ color: 'var(--leather)', marginBottom: 14 }}>
          Cómo funciona
        </div>
        <h1 className="display italic" style={{ fontSize: 64, lineHeight: 1.02, margin: 0 }}>
          Nosotros somos el curador. <span style={{ fontStyle: 'normal' }}>Vinted es el escaparate.</span>
        </h1>
        <p style={{ fontSize: 17, lineHeight: 1.7, marginTop: 24, opacity: 0.85 }}>
          <i>wax2hand</i> es un archivo curado de chaquetas Barbour pre-amadas. Las encontramos en ventas de
          finca, subastas y armarios de gamekeepers; las inspeccionamos, las re-enceramos cuando hace falta
          y las publicamos en Vinted. Esta web es el escaparate; la compra ocurre en Vinted con su Buyer
          Protection.
        </p>
      </section>

      <section style={{ padding: '30px 56px 80px', maxWidth: 900, margin: '0 auto' }}>
        <Filet color="var(--leather)" style={{ marginBottom: 32 }} />
        <ol style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 28 }}>
          {[
            ['I.', 'Encuentras tu pieza aquí', 'Cada lot tiene su ficha con fotos, talla y notas. Pinchas en "Ver en Vinted".'],
            ['II.', 'Pagas en Vinted', 'Vinted procesa el pago con tarjeta o transferencia. Tú decides.'],
            ['III.', 'Vinted gestiona el envío', 'Recibes el envío rastreado en 3–7 días normalmente. Tienes 14 días para revisarla.'],
            ['IV.', 'Re-encerado de por vida', '¿Compraste por aquí? Tu chaqueta vuelve gratis al taller cada par de inviernos.'],
          ].map(([n, t, d]) => (
            <li key={n} style={{ display: 'grid', gridTemplateColumns: '80px 1fr', gap: 24, alignItems: 'baseline' }}>
              <div className="display italic" style={{ fontSize: 38, color: 'var(--leather)' }}>
                {n}
              </div>
              <div>
                <div className="display" style={{ fontSize: 24, marginBottom: 4 }}>
                  {t}
                </div>
                <p style={{ fontSize: 15, lineHeight: 1.65, margin: 0, opacity: 0.82 }}>{d}</p>
              </div>
            </li>
          ))}
        </ol>

        <div style={{ marginTop: 50, display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
          <Link href="/jackets" className="btn solid">
            Ver el archivo
          </Link>
          <VintedBadge />
        </div>
      </section>
    </div>
  );
}
