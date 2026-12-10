# Penu – Next.js-Projekt (PWA)

Penu – The Never Ending Downfall als installierbare Web-App für das iPhone.
Ein schlankes Next.js-Projekt ohne weitere Abhängigkeiten außer Next.js und React.

## Aufbau

```
penu/
├─ app/
│  ├─ route.js          liefert das Spiel unter "/" aus (statisch beim Build erzeugt)
│  ├─ layout.js         Wurzel-Layout, nur für Next.js-eigene Seiten
│  └─ not-found.js      Seite „Nicht gefunden“
├─ penu/
│  └─ index.html        das komplette Spiel (Gameplay, Design, Speichern: unverändert)
├─ public/
│  ├─ manifest.webmanifest
│  ├─ sw.js             Service Worker für den Offline-Start
│  └─ icons/            192, 512, Maskable 512, Apple Touch 180
├─ next.config.mjs      Header für Service Worker und Manifest
├─ package.json
└─ .gitignore
```

Penu ist eine eigenständige HTML-Datei mit eigenem Script. Statt sie in React-Komponenten zu zerlegen
(was das Spiel verändern würde), liefert `app/route.js` sie beim Build einmal als statische Seite aus.
Das Spiel bleibt dadurch exakt so, wie es ist.

## Lokal starten

Voraussetzung: Node.js 18.18 oder neuer.

```bash
npm install
npm run dev
```

Dann `http://localhost:3000` öffnen. Für einen Test wie in Produktion:

```bash
npm run build
npm start
```

## Auf Vercel veröffentlichen

**Variante A, über GitHub (empfohlen):**
1. Projektordner in ein neues GitHub-Repository hochladen.
2. Auf vercel.com „Add New → Project“ wählen und das Repository importieren.
3. Vercel erkennt Next.js automatisch. Einfach auf „Deploy“ tippen.

**Variante B, über die Kommandozeile:**
```bash
npx vercel
```

Vercel liefert automatisch über HTTPS aus. HTTPS ist Pflicht für die Installation und den Service Worker.

## Spiel aktualisieren

1. Neue Version des Spiels als `penu/index.html` ablegen. Den PWA-Teil im `<head>` und am Ende behalten
   (Manifest-Link, Apple-Meta-Tags, Style-Block `pwa-iphone`, Service-Worker-Script).
2. In `public/sw.js` die Konstante `VERSION` hochzählen, zum Beispiel auf `penu-v2`.
3. Neu deployen. Spielstände bleiben dabei erhalten.

## Spielstände

- Penu speichert im `localStorage` des Geräts: alle 5 Sekunden, beim Wechsel in eine andere App und beim Schließen.
- Der Service Worker speichert nur Dateien und berührt keine Spielstände.
- Die App auf dem Home-Bildschirm hat einen **eigenen Speicher, getrennt von Safari**.
  Am besten erst installieren, dann nur noch in der App spielen.
- Für Apps auf dem Home-Bildschirm gilt die 7-Tage-Löschregel von Safari nicht.
  Gelöscht wird nur, wenn du die App entfernst oder die Website-Daten löschst.
- Wichtig: Spielstände hängen an der Adresse. Bleib bei einer Domain, sonst beginnt Penu dort neu.

## Penu auf dem iPhone installieren

1. Die Vercel-Adresse in **Safari** öffnen.
2. Unten auf das **Teilen-Symbol** tippen (Quadrat mit Pfeil nach oben).
3. **„Zum Home-Bildschirm“** wählen.
4. Name „Penu“ stehen lassen und **„Hinzufügen“** tippen.
5. Penu über das neue Icon starten: Vollbild, ohne Safari-Leisten.

Einmal mit Internet öffnen, dann startet Penu auch offline.
