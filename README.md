# GrimTarot (geladen aus grimtarot-1.0.1.apk)

## Was ist das?
- Android-APK (WebView/PWA-Wrapper) mit einer Vite/React-Webapp.
- App: "GrimTarot - Aleister Crowley Thoth Tarot Orakel" (offline Legesysteme).
- Version laut Paket: 1.0.1 (APK aus ~/Downloads).

## Struktur
- `grimtarot-1.0.1.apk` – Original-APK.
- `apk_extracted/` – Roh-Extraktion des APK.
- `www/` – Arbeitskopie der Web-Assets (hier bearbeiten):
  - `index.html` – Einstieg
  - `assets/index-DT572n_c.js` – gebündeltes/minifiziertes App-JS (React/Vite build)
  - `assets/index-BakKQGC0.css` – gebündeltes CSS
  - `assets/grim_thoth_*.jpg` – Kartenbilder (Thoth)
  - `assets/aistudio/` – zusätzliches Bild
  - `server.cjs` (+ map) – Express-Server (optional Gemini-Interpretation via /api/tarot-ai-interpretation)
  - `manifest.webmanifest`, `sw.js`, Icons

## Hinweis zum Quellcode
Im APK liegen nur **gebaute/minifizierte** Web-Assets, kein originaler React/TS-Quellcode.
Verbesserungen sind möglich durch:
- direktes Editieren von `www/index.html`, `www/assets/index-BakKQGC0.css`
- Patchen/Ersetzen des Bundles (`www/assets/index-DT572n_c.js`) oder Neubau einer eigenen App
- Neu-Packen als Web/PWA oder Rebuild als APK (benötigt Android-Tooling)

## Lokal starten (statisch)
```bash
cd ~/grimtarot/www
python3 -m http.server 8080
# dann http://localhost:8080 öffnen
```

## API-Server (aus Bundle, benötigt Node-Dependencies)
`server.cjs` erwartet u.a. express/vite/@google/genai/dotenv und einen Vite-Projektkontext.
Für reine Offline-Nutzung reicht der statische Server.
