import Link from 'next/link';
import { getJackets } from '@/lib/data';
import { ProductCard } from '@/components/ProductCard';

export const metadata = { title: 'Archivo · wax2hand' };
export const revalidate = 3600;

type Search = { sort?: string; size?: string; cond?: string };

export default async function ListingPage({
  searchParams,
}: {
  searchParams: Promise<Search>;
}) {
  const sp = await searchParams;
  const all = await getJackets();

  let items = all.slice();
  if (sp.size) items = items.filter((j) => (j.size || '').toLowerCase() === sp.size!.toLowerCase());
  if (sp.cond) items = items.filter((j) => (j.condition || '').toLowerCase() === sp.cond!.toLowerCase());

  if (sp.sort === 'price-asc') items.sort((a, b) => a.price - b.price);
  else if (sp.sort === 'price-desc') items.sort((a, b) => b.price - a.price);
  else items.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));

  const sizes = unique(all.map((j) => j.size).filter(Boolean) as string[]);
  const conds = unique(all.map((j) => j.condition).filter(Boolean) as string[]);

  return (
    <div className="view-fade">
      <section
        style={{
          padding: '60px 56px 44px',
          borderBottom: '1px solid var(--line)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 50,
          alignItems: 'center',
        }}
      >
        <div>
          <div
            className="eyebrow"
            style={{ marginBottom: 14, color: 'var(--leather)', display: 'flex', gap: 10 }}
          >
            <Link href="/">Inicio</Link>
            <span>›</span>
            <span style={{ color: 'var(--ink)' }}>Wax jackets</span>
          </div>
          <h1 className="display" style={{ fontSize: 76, lineHeight: 0.96, margin: 0 }}>
            Wax jackets, <span style={{ fontStyle: 'italic' }}>Barbour</span>.
          </h1>
          <p style={{ fontSize: 15, lineHeight: 1.6, maxWidth: 540, marginTop: 18, opacity: 0.82 }}>
            {items.length} {items.length === 1 ? 'pieza' : 'piezas'} en el archivo. Cada una con su historia
            y su listing en Vinted.
          </p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
          <div className="display italic" style={{ fontSize: 64, lineHeight: 0.9 }}>
            {items.length}
          </div>
          <div className="eyebrow" style={{ opacity: 0.65 }}>
            lots
          </div>
        </div>
      </section>

      {/* Filter chip row */}
      {(sizes.length > 0 || conds.length > 0) && (
        <div
          style={{
            padding: '16px 56px',
            borderBottom: '1px solid var(--line)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            flexWrap: 'wrap',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
            <span className="eyebrow" style={{ opacity: 0.6 }}>
              Talla:
            </span>
            <ChipLink active={!sp.size} href={buildHref(sp, { size: undefined })}>
              Todas
            </ChipLink>
            {sizes.map((s) => (
              <ChipLink key={s} active={sp.size === s} href={buildHref(sp, { size: s })}>
                {s}
              </ChipLink>
            ))}
          </div>
          <form>
            <label
              className="eyebrow"
              style={{ opacity: 0.7, display: 'inline-flex', alignItems: 'center', gap: 8 }}
            >
              Ordenar:
              <select
                name="sort"
                defaultValue={sp.sort || 'recent'}
                style={{ background: 'transparent', border: 0, font: 'inherit', cursor: 'pointer' }}
              >
                <option value="recent">Recientes</option>
                <option value="price-asc">Precio ↑</option>
                <option value="price-desc">Precio ↓</option>
              </select>
            </label>
            {sp.size && <input type="hidden" name="size" value={sp.size} />}
            {sp.cond && <input type="hidden" name="cond" value={sp.cond} />}
            <button
              type="submit"
              className="btn sm"
              style={{ marginLeft: 12, border: '1px solid var(--line)' }}
            >
              Aplicar
            </button>
          </form>
        </div>
      )}

      <section style={{ padding: '36px 56px 80px' }}>
        {items.length > 0 ? (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 28,
              rowGap: 44,
            }}
          >
            {items.map((j) => (
              <ProductCard key={j.id} jacket={j} />
            ))}
          </div>
        ) : (
          <div
            style={{
              padding: '80px 40px',
              textAlign: 'center',
              border: '1px dashed var(--line)',
              background: 'rgba(110,74,42,0.05)',
            }}
          >
            <div className="display italic" style={{ fontSize: 32 }}>
              {all.length === 0 ? 'El archivo está vacío.' : 'Nada encaja todavía.'}
            </div>
            <p style={{ marginTop: 14, opacity: 0.7, maxWidth: 420, margin: '14px auto 0' }}>
              {all.length === 0
                ? 'Ejecuta el script de scraping (npm run sync) para traer las chaquetas desde Vinted.'
                : 'Prueba quitando algún filtro.'}
            </p>
            {all.length > 0 && (
              <Link href="/jackets" className="btn ghost" style={{ marginTop: 22 }}>
                Limpiar filtros
              </Link>
            )}
          </div>
        )}
      </section>
    </div>
  );
}

function unique<T>(arr: T[]): T[] {
  return Array.from(new Set(arr));
}

function buildHref(current: Search, patch: Partial<Search>): string {
  const merged = { ...current, ...patch } as Record<string, string | undefined>;
  const qs = Object.entries(merged)
    .filter(([, v]) => v !== undefined && v !== '')
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v as string)}`)
    .join('&');
  return '/jackets' + (qs ? '?' + qs : '');
}

function ChipLink({
  active,
  href,
  children,
}: {
  active?: boolean;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className={'chip' + (active ? ' is-on' : '')}>
      {children}
    </Link>
  );
}
