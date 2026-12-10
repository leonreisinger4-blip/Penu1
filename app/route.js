// Liefert das Spiel unter "/" aus.
// Penu ist eine eigenständige HTML-Datei (penu/index.html) mit eigenem Script.
// Sie wird beim Build einmal gelesen und als statische Seite ausgeliefert,
// dadurch bleibt das Spiel genau so, wie es ist.
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const dynamic = 'force-static';

export async function GET() {
  const html = await readFile(join(process.cwd(), 'penu', 'index.html'), 'utf8');
  return new Response(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=0, must-revalidate',
    },
  });
}
