# GrimTarot Android Wrapper (reproduzierbarer Build)

Minimaler WebView-Wrapper, der `../www/` als lokale App aus `assets/www` lädt (über `https://app.local/*` Interception, damit absolute `/assets/...`-Pfade funktionieren).

## Build

```bash
./scripts/build-debug.sh
# Output: ./build/grimtarot-1.0.1-debug.apk
```

Voraussetzungen (lokal vorhanden):
- Android SDK Build-Tools + Platform (`/home/johndoe/Android/Sdk`)
- JDK 17 (`/home/johndoe/tools/jdk17`)
- Debug-Keystore (`~/.android/debug.keystore`)

## Hinweis
- Debug-signiert (für Sideloading). Für Release eigenen Keystore + Versionierung verwenden.
- Wrapper serviert Assets aus `assets/www`; dafür muss die Web-App mit absoluten Pfaden gebaut sein (wie aktuell).
