#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
WWW="$ROOT/../www"
ESBUILD="/home/johndoe/.local/share/pnpm/bin/pnpx esbuild"

mkdir -p "$WWW/assets"
# bundle
$ESBUILD "$ROOT/src/main.js" --bundle --outfile="$WWW/assets/index-app.js" --loader:.js=jsx --platform=browser --format=esm --minify
# ensure css exists (esbuild emits alongside js when imported)
if [ -f "$WWW/assets/index-app.css" ]; then :; fi

# copy public assets that may be missing
cp -rn "$ROOT/public/." "$WWW/" 2>/dev/null || true

# write index.html
cat > "$WWW/index.html" << 'HTML'
<!doctype html>
<html lang="de" class="dark">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
    <title>GrimTarot - Aleister Crowley Thoth Tarot Orakel</title>
    <meta name="description" content="Aleister Crowley Thoth Tarot App mit offline Legesystemen: Tageskarte, 3-, 4-, 7-Karten, Liebeslegung, Thelemisches Kreuz und Astrologische Häuser – mit detaillierter Crowley-Symbolik." />
    <meta name="theme-color" content="#0a0a0b" />
    <meta name="mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
    <meta name="apple-mobile-web-app-title" content="GrimTarot" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <link rel="icon" type="image/x-icon" href="/favicon.ico" />
    <link rel="icon" type="image/svg+xml" href="/icon.svg" />
    <meta property="og:title" content="GrimTarot - Aleister Crowley Thoth Tarot Orakel" />
    <meta property="og:description" content="Aleister Crowley Thoth Tarot App mit offline Legesystemen: Tageskarte, 3-, 4-, 7-Karten, Liebeslegung, Thelemisches Kreuz und Astrologische Häuser – mit detaillierter Crowley-Symbolik." />
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;900&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" crossorigin href="/assets/index-app.css">
    <script type="module" crossorigin src="/assets/index-app.js"></script>
    <link rel="manifest" href="/manifest.webmanifest">
  </head>
  <body class="bg-[#0a0a0b] text-[#d4d4d8]">
    <div id="root"></div>
  </body>
</html>
HTML
echo "Built www: $WWW"
