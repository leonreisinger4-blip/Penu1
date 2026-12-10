// Wurzel-Layout. Das Spiel selbst läuft über app/route.js unter "/".
// Dieses Layout wird nur für Next.js-eigene Seiten wie "Nicht gefunden" gebraucht.
export const metadata = {
  title: 'Penu',
  manifest: '/manifest.webmanifest',
  icons: { apple: '/icons/apple-touch-icon.png' },
};

export const viewport = {
  themeColor: '#140e1d',
};

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <body style={{ margin: 0, background: '#1d1529', color: '#f7f0e2', fontFamily: 'system-ui, sans-serif' }}>
        {children}
      </body>
    </html>
  );
}
