# GrimTarot (rekonstruiertes Quellprojekt)

Rekonstruiert aus `grimtarot-1.0.1.apk` (gebautes Vite/React-Bundle) am 2026-12-05.

## Status (Schritt 1)

- ✅ APK entpackt, Web-Assets extrahiert (`../www/`)
- ✅ JS-Bundle mit `webcrack` deobfusziert/unminified → `src/app.deobfuscated.js`
- ✅ CSS extrahiert → `src/app.css`
- ✅ Statische Assets nach `public/` kopiert (Kartenbilder, Icons, Manifest)
- ✅ Vite-Projektgerüst angelegt (`package.json`, `vite.config.js`, `index.html`)
- ⚠️ App-Code liegt noch als **ein einzelnes deobfusziertes Bundle** vor (React-Runtime + App zusammen). Das ist lauffähig/editierbar, aber noch nicht modular.

## Originale Quellstruktur (aus Bundle-Debug-Infos)

- `/app/applet/src/main.tsx`
- `/app/applet/src/App.tsx`
- `/app/applet/src/i18n/LanguageContext.tsx`
- `/app/applet/src/components/CardLexicon.tsx`
- `/app/applet/src/components/CardShuffleDraw.tsx`
- `/app/applet/src/components/DailyRitualReminder.tsx`
- `/app/applet/src/components/ElementalDignitiesView.tsx`
- `/app/applet/src/components/InfoView.tsx`
- `/app/applet/src/components/LanguageSelector.tsx`
- `/app/applet/src/components/Navbar.tsx`
- `/app/applet/src/components/OfflineInstallersHub.tsx`
- `/app/applet/src/components/PWAInstallButton.tsx`
- `/app/applet/src/components/ReadingJournal.tsx`
- `/app/applet/src/components/ReadingResult.tsx`
- `/app/applet/src/components/SecurityAuditModal.tsx`
- `/app/applet/src/components/SpreadSelection.tsx`
- `/app/applet/src/components/ThothCardView.tsx`
- `/app/applet/src/components/ThothGuide.tsx`

## Entwicklung

```bash
# statisch (ohne Dependencies) – nutzt die funktionierende www-Kopie
python3 -m http.server 8080 --directory ../www

# oder Vite (wenn Dependencies installiert sind)
pnpm install
pnpm dev
```

## Nächste Refactor-Schritte

1. `src/app.deobfuscated.js` in Module aufteilen (React-Runtime entfernen, npm-React nutzen).
2. Komponenten gemäß Originalstruktur nach `src/components/` extrahieren.
3. Karten-/Spread-Daten nach `src/data/` auslagern.
4. Inhaltslücken fixen: Positions-Deutungen für Thelemisches Kreuz & Astrologische Häuser; Sprachkonsistenz.
5. APK-Build über echtes Android/Capacitor-Projekt reproduzierbar machen.
