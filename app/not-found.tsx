import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{ padding: '120px 56px', textAlign: 'center' }}>
      <div className="display italic" style={{ fontSize: 72, lineHeight: 1 }}>
        No encontrada.
      </div>
      <p style={{ marginTop: 18, opacity: 0.75, maxWidth: 420, margin: '18px auto 0' }}>
        Puede que la pieza ya esté re-homed, o que la URL esté torcida. Vuelve al archivo y empieza por ahí.
      </p>
      <Link href="/jackets" className="btn solid" style={{ marginTop: 26, display: 'inline-flex' }}>
        Volver al archivo
      </Link>
    </div>
  );
}
