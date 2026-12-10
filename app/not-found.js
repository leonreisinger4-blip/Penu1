export default function NotFound() {
  return (
    <main style={{ minHeight: '100dvh', display: 'grid', placeItems: 'center', textAlign: 'center', padding: 24 }}>
      <div>
        <h1 style={{ color: '#f4d03f', margin: '0 0 8px' }}>Hier ist nichts.</h1>
        <p style={{ margin: '0 0 20px' }}>Nicht mal Pfand. Penu hat schon nachgesehen.</p>
        <a href="/" style={{ display: 'inline-block', background: '#f4d03f', color: '#1d1529', fontWeight: 800, padding: '12px 20px', borderRadius: 12, textDecoration: 'none' }}>
          Zurück zu Penu
        </a>
      </div>
    </main>
  );
}
